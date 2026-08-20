import { TNGISConfig } from '../../types';

export type { TNGISConfig };

export const DEFAULT_TNGIS_CONFIG: TNGISConfig = {
  generic_api_base_url: 'https://tngis.tnega.org/generic_api',
  inside_boundary_base_url: 'https://tngis.tn.gov.in/apps/generic_api',
  app_name: '',
  mode: 'DEMO', // Defaults to DEMO until user chooses LIVE, with clear indicators
  timeout_ms: 10000,
  retry_count: 2,
  rate_limit_per_minute: 60,
};

const STORAGE_KEY = 'unikorn360_tngis_config';

export function getTNGISConfig(): TNGISConfig {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...DEFAULT_TNGIS_CONFIG, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.warn('Failed to parse TNGIS config from localStorage', e);
  }
  return DEFAULT_TNGIS_CONFIG;
}

export function saveTNGISConfig(config: Partial<TNGISConfig>): TNGISConfig {
  const current = getTNGISConfig();
  const updated: TNGISConfig = { ...current, ...config };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function resetTNGISConfig(): TNGISConfig {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_TNGIS_CONFIG));
  return DEFAULT_TNGIS_CONFIG;
}
