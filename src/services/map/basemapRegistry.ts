import { BasemapProviderConfig, BasemapType } from '../../types';

export const STANDARD_BASEMAPS: BasemapProviderConfig[] = [
  {
    id: 'SATELLITE',
    name: 'High-Resolution Satellite',
    type: 'tile',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics, and the GIS User Community',
    maxZoom: 19,
    isDefault: true,
    description: 'Orthorectified high-resolution satellite imagery for visual building footprints, rooftop structures, and cadastral contextual inspection.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=120&auto=format&fit=crop&q=80',
  },
  {
    id: 'STREET',
    name: 'Standard Street Vector',
    type: 'tile',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
    subdomains: ['a', 'b', 'c'],
    description: 'Road networks, street names, municipal corridors, landmarks, and administrative boundaries.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=120&auto=format&fit=crop&q=80',
  },
  {
    id: 'TERRAIN',
    name: 'Topographic & Relief',
    type: 'tile',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: 'Map data: &copy; OpenStreetMap contributors, SRTM | Style: &copy; OpenTopoMap (CC-BY-SA)',
    maxZoom: 17,
    subdomains: ['a', 'b', 'c'],
    description: 'Contour lines, elevation contours, hydrological drainages, and physical terrain reliefs.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=120&auto=format&fit=crop&q=80',
  },
  {
    id: 'DARK_CANVAS',
    name: 'Dark Carto Grid',
    type: 'tile',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attributions">CARTO</a>',
    maxZoom: 19,
    subdomains: ['a', 'b', 'c', 'd'],
    description: 'High-contrast dark canvas optimized for thematic anomaly visualization, heatmaps, and spatial buffers.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=120&auto=format&fit=crop&q=80',
  },
];

const BASEMAP_STORAGE_KEY = 'unikorn360_registered_basemaps';

/**
 * Retrieves all registered basemap providers.
 * Includes standard providers plus any custom or authorized WMS/WMTS layers configured.
 */
export function getRegisteredBasemaps(): BasemapProviderConfig[] {
  try {
    const saved = localStorage.getItem(BASEMAP_STORAGE_KEY);
    if (saved) {
      const custom = JSON.parse(saved);
      if (Array.isArray(custom) && custom.length > 0) {
        return [...STANDARD_BASEMAPS, ...custom];
      }
    }
  } catch (e) {
    console.warn('Failed to parse custom basemap providers from localStorage', e);
  }
  return STANDARD_BASEMAPS;
}

/**
 * Returns the default basemap provider (SATELLITE-first architecture).
 */
export function getDefaultBasemap(): BasemapProviderConfig {
  const all = getRegisteredBasemaps();
  return all.find(b => b.isDefault || b.id === 'SATELLITE') || STANDARD_BASEMAPS[0];
}

/**
 * Finds a basemap provider by identifier.
 */
export function getBasemapById(id: string): BasemapProviderConfig {
  const all = getRegisteredBasemaps();
  return all.find(b => b.id === id) || getDefaultBasemap();
}

/**
 * Registers an authorized basemap provider (e.g., future authorized TNGIS WMS/WMTS/Tile service).
 */
export function registerBasemapProvider(provider: BasemapProviderConfig): BasemapProviderConfig[] {
  const all = getRegisteredBasemaps();
  const existingIdx = all.findIndex(b => b.id === provider.id);
  let customList: BasemapProviderConfig[] = [];
  
  try {
    const saved = localStorage.getItem(BASEMAP_STORAGE_KEY);
    if (saved) customList = JSON.parse(saved);
  } catch (e) {}

  const customIdx = customList.findIndex(b => b.id === provider.id);
  if (customIdx >= 0) {
    customList[customIdx] = provider;
  } else {
    customList.push(provider);
  }

  localStorage.setItem(BASEMAP_STORAGE_KEY, JSON.stringify(customList));
  return getRegisteredBasemaps();
}
