/**
 * Google Street View Module Configuration & JS API Loader
 * 
 * Complies with Google Maps Platform Code Assist guidelines.
 * Uses solution attribution: gmp_mcp_codeassist_v1_aistudio
 */

import { setOptions, importLibrary } from '@googlemaps/js-api-loader';

export interface GoogleStreetViewConfig {
  apiKey: string;
  isConfigured: boolean;
  attributionId: string;
  defaultRadiusMeters: number;
}

let isOptionsSet = false;
let cachedConfig: GoogleStreetViewConfig | null = null;

export const GOOGLE_MAPS_ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';

/**
 * Retrieves the current Street View configuration
 */
export async function getStreetViewConfig(): Promise<GoogleStreetViewConfig> {
  if (cachedConfig && cachedConfig.isConfigured) {
    return cachedConfig;
  }

  // Check client-side Vite environment variable first
  const clientKey = (import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY || '';

  if (clientKey && clientKey !== 'MY_GOOGLE_MAPS_API_KEY') {
    cachedConfig = {
      apiKey: clientKey,
      isConfigured: true,
      attributionId: GOOGLE_MAPS_ATTRIBUTION_ID,
      defaultRadiusMeters: 100,
    };
    return cachedConfig;
  }

  // Otherwise check backend configuration endpoint
  try {
    const res = await fetch('/api/streetview/config');
    if (res.ok) {
      const data = await res.json();
      cachedConfig = {
        apiKey: data.clientApiKey || '',
        isConfigured: Boolean(data.configured),
        attributionId: GOOGLE_MAPS_ATTRIBUTION_ID,
        defaultRadiusMeters: 100,
      };
      return cachedConfig;
    }
  } catch (err) {
    console.warn('Could not fetch Street View server config:', err);
  }

  cachedConfig = {
    apiKey: '',
    isConfigured: false,
    attributionId: GOOGLE_MAPS_ATTRIBUTION_ID,
    defaultRadiusMeters: 100,
  };
  return cachedConfig;
}

/**
 * Initializes and loads the Google Maps JavaScript API (Street View library)
 */
export async function loadGoogleMapsStreetView(apiKey?: string): Promise<typeof google> {
  if (typeof window !== 'undefined' && (window as any).google?.maps?.StreetViewPanorama) {
    return (window as any).google;
  }

  const keyToUse = apiKey || (await getStreetViewConfig()).apiKey;
  if (!keyToUse) {
    throw new Error('GOOGLE_MAPS_API_KEY is not configured.');
  }

  if (!isOptionsSet) {
    setOptions({
      key: keyToUse,
      v: 'weekly',
    });
    isOptionsSet = true;
  }

  await importLibrary('streetView');
  await importLibrary('maps');
  return (window as any).google;
}
