/**
 * Google Street View Property Intelligence Module
 * 
 * Provider abstraction decoupling the core Property Intelligence engine from Google Maps Platform.
 * Supports metadata pre-check to prevent unnecessary billable dynamic panorama loads.
 */

export * from './googleStreetViewConfig';
export * from './googleStreetViewMetadata';
export * from './googleStreetViewViewer';

export interface StreetViewProvider {
  name: 'GOOGLE_MAPS_PLATFORM' | 'CUSTOM';
  checkAvailability: (lat: number, lng: number, radius?: number) => Promise<import('./googleStreetViewMetadata').StreetViewMetadataResult>;
}

import { getStreetViewMetadata } from './googleStreetViewMetadata';

export const defaultStreetViewProvider: StreetViewProvider = {
  name: 'GOOGLE_MAPS_PLATFORM',
  checkAvailability: (lat, lng, radius) => getStreetViewMetadata(lat, lng, radius),
};
