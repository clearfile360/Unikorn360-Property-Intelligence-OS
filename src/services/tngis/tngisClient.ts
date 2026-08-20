import { getTNGISConfig } from './tngisConfig';
import { AuditEvent } from '../../types';

export interface TNGISRequestOptions {
  method: 'GET' | 'POST';
  endpoint: string;
  baseUrlType: 'generic' | 'inside_boundary';
  params?: Record<string, any>;
  body?: Record<string, any>;
  cacheKey?: string;
  cacheTtlMs?: number;
}

export interface TNGISResponse<T = any> {
  success: boolean;
  status: number;
  data: T | null;
  error?: string;
  latency_ms: number;
  is_demo: boolean;
  source: 'TNGIS_API' | 'DEMO_SYNTHETIC';
  cached: boolean;
  raw_response?: any;
}

// In-Memory Cache with TTL
interface CacheEntry {
  data: any;
  expiry: number;
}

const memoryCache = new Map<string, CacheEntry>();

export async function executeTNGISRequest<T = any>(options: TNGISRequestOptions): Promise<TNGISResponse<T>> {
  const config = getTNGISConfig();
  const startTime = Date.now();

  // 1. Check cache if key provided
  if (options.cacheKey) {
    const cached = memoryCache.get(options.cacheKey);
    if (cached && cached.expiry > Date.now()) {
      return {
        success: true,
        status: 200,
        data: cached.data,
        latency_ms: 2,
        is_demo: config.mode === 'DEMO',
        source: config.mode === 'DEMO' ? 'DEMO_SYNTHETIC' : 'TNGIS_API',
        cached: true,
      };
    }
  }

  // 2. Determine URL
  const baseUrl = options.baseUrlType === 'inside_boundary' 
    ? config.inside_boundary_base_url 
    : config.generic_api_base_url;

  // We proxy through our full-stack Express server route `/api/tngis/proxy` to eliminate CORS and enforce logging
  const proxyEndpoint = '/api/tngis/proxy';

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), config.timeout_ms || 10000);

    const response = await fetch(proxyEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        targetUrl: `${baseUrl}${options.endpoint.startsWith('/') ? options.endpoint : `/${options.endpoint}`}`,
        method: options.method,
        params: options.params,
        body: options.body,
        mode: config.mode,
        appName: config.app_name,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    const latency = Date.now() - startTime;

    if (!response.ok) {
      const errText = await response.text();
      logAudit({
        action: `TNGIS_${options.endpoint}`,
        api_endpoint: options.endpoint,
        parameters: options.params || options.body,
        response_status: response.status,
        latency_ms: latency,
        result_summary: 'HTTP Error response from TNGIS',
        error_message: errText,
      });

      return {
        success: false,
        status: response.status,
        data: null,
        error: `TNGIS API responded with status ${response.status}: ${errText}`,
        latency_ms: latency,
        is_demo: config.mode === 'DEMO',
        source: 'TNGIS_API',
        cached: false,
      };
    }

    const resJson = await response.json();

    // Cache if requested and successful
    if (options.cacheKey && resJson) {
      const ttl = options.cacheTtlMs || 5 * 60 * 1000; // 5 mins default
      memoryCache.set(options.cacheKey, {
        data: resJson.data || resJson,
        expiry: Date.now() + ttl,
      });
    }

    logAudit({
      action: `TNGIS_${options.endpoint}`,
      api_endpoint: options.endpoint,
      parameters: options.params || options.body,
      response_status: 200,
      latency_ms: latency,
      result_summary: 'Successful TNGIS API response',
    });

    return {
      success: true,
      status: 200,
      data: resJson.data !== undefined ? resJson.data : resJson,
      latency_ms: latency,
      is_demo: Boolean(resJson.is_demo || config.mode === 'DEMO'),
      source: (resJson.is_demo || config.mode === 'DEMO') ? 'DEMO_SYNTHETIC' : 'TNGIS_API',
      cached: false,
      raw_response: resJson,
    };
  } catch (error: any) {
    const latency = Date.now() - startTime;
    const isTimeout = error.name === 'AbortError';
    const errMsg = isTimeout ? `Request timed out after ${config.timeout_ms}ms` : (error.message || 'Network failure');

    logAudit({
      action: `TNGIS_${options.endpoint}`,
      api_endpoint: options.endpoint,
      parameters: options.params || options.body,
      response_status: isTimeout ? 504 : 500,
      latency_ms: latency,
      result_summary: 'TNGIS Request Failed',
      error_message: errMsg,
    });

    return {
      success: false,
      status: isTimeout ? 504 : 500,
      data: null,
      error: errMsg,
      latency_ms: latency,
      is_demo: config.mode === 'DEMO',
      source: 'TNGIS_API',
      cached: false,
    };
  }
}

// Client Audit Logger helper
const AUDIT_STORAGE_KEY = 'unikorn360_audit_logs';

export function logAudit(event: Partial<AuditEvent>): void {
  try {
    const saved = localStorage.getItem(AUDIT_STORAGE_KEY);
    const logs: AuditEvent[] = saved ? JSON.parse(saved) : [];
    const newEvent: AuditEvent = {
      id: `audit-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      user_id: 'usr-current',
      user_email: 'raj.asusrog@gmail.com',
      action: event.action || 'GIS_QUERY',
      api_endpoint: event.api_endpoint,
      parameters: event.parameters,
      response_status: event.response_status || 200,
      latency_ms: event.latency_ms || 0,
      result_summary: event.result_summary || 'Action completed',
      error_message: event.error_message,
      property_id: event.property_id,
    };
    logs.unshift(newEvent);
    // Keep max 200 entries
    if (logs.length > 200) logs.pop();
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(logs));
  } catch (e) {
    console.warn('Could not save audit log', e);
  }
}

export function getAuditLogs(): AuditEvent[] {
  try {
    const saved = localStorage.getItem(AUDIT_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
}

export function clearAuditLogs(): void {
  try {
    localStorage.removeItem(AUDIT_STORAGE_KEY);
  } catch (e) {
    console.warn('Could not clear audit logs', e);
  }
}
