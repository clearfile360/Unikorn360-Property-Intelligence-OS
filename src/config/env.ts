export type AppEnv = 'development' | 'staging' | 'production';

export function getAppEnv(): AppEnv {
  const envVal = ((import.meta as any).env?.VITE_APP_ENV as string)?.toLowerCase();
  if (envVal === 'production' || envVal === 'staging') {
    return envVal;
  }
  // In development Vite server, default to development unless explicitly set to production
  if ((import.meta as any).env?.DEV) {
    return 'development';
  }
  return 'production';
}

export function isProduction(): boolean {
  return getAppEnv() === 'production';
}

export function isStaging(): boolean {
  return getAppEnv() === 'staging';
}

export function isDevelopment(): boolean {
  return getAppEnv() === 'development';
}

/**
 * Synthetic / Mock data is strictly restricted to development mode.
 * In staging and production, all data must originate from Supabase.
 */
export function allowSyntheticData(): boolean {
  return isDevelopment();
}

/**
 * Demo fallback responses are disabled in staging and production.
 */
export function allowDemoFallbacks(): boolean {
  return isDevelopment();
}

/**
 * Simulated file ingestion and sample mocks are gated to development.
 */
export function allowSimulatedUploads(): boolean {
  return isDevelopment();
}
