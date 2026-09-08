/**
 * Google Street View Metadata Service
 * 
 * Queries Street View Metadata to determine panorama existence, acquisition date,
 * and panorama ID before loading billable dynamic Street View panoramas.
 * 
 * Source: Google Maps Platform Code Assist
 * Solution Attribution: gmp_mcp_codeassist_v1_aistudio
 */

export interface StreetViewMetadataResult {
  success: boolean;
  configured: boolean;
  status: 'OK' | 'ZERO_RESULTS' | 'KEY_NOT_CONFIGURED' | 'UNAVAILABLE' | 'ERROR';
  status_text: string;
  imagery_available: boolean;
  date?: string | null;
  pano_id?: string | null;
  copyright?: string;
  location?: {
    lat: number;
    lng: number;
  };
  distance_meters?: number;
  error_details?: string;
  checked_at?: string;
}

/**
 * Calculates geodesic distance between two lat/lng coordinates in meters (Haversine formula)
 */
function calculateDistanceMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371e3; // metres
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
  const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

/**
 * Queries Street View Metadata for a given coordinate.
 * Uses metadata first to check availability without triggering full interactive panorama loads.
 */
export async function getStreetViewMetadata(
  lat: number,
  lng: number,
  radius: number = 100
): Promise<StreetViewMetadataResult> {
  const checked_at = new Date().toISOString();

  try {
    const response = await fetch('/api/streetview/metadata', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ lat, lng, radius }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Failed to reach Street View metadata proxy`);
    }

    const data: StreetViewMetadataResult = await response.json();

    let distance_meters: number | undefined = undefined;
    if (data.location && typeof data.location.lat === 'number' && typeof data.location.lng === 'number') {
      distance_meters = calculateDistanceMeters(lat, lng, data.location.lat, data.location.lng);
    }

    return {
      ...data,
      distance_meters,
      checked_at,
    };
  } catch (err: any) {
    console.warn('Street View metadata lookup error:', err);
    return {
      success: false,
      configured: false,
      status: 'ERROR',
      status_text: 'Unable to query Street View Metadata service.',
      imagery_available: false,
      error_details: err?.message || 'Network exception querying Street View API',
      checked_at,
    };
  }
}
