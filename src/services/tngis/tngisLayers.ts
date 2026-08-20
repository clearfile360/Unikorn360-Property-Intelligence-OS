import { GISLayerConfig } from '../../types';

export type { GISLayerConfig };

export const DEFAULT_GIS_LAYERS: GISLayerConfig[] = [
  {
    layer_id: 'tn_admin_ward_boundary',
    layer_name: 'Urban Ward & Municipal Boundaries',
    category: 'ADMINISTRATIVE',
    source: 'TNGIS / Commissionerate of Municipal Administration',
    last_updated: '2026-06-01',
    status: 'ACTIVE',
    opacity: 0.85,
    description: 'Statutory ward and municipal administrative boundary extents for tax jurisdiction mapping.',
    enabled: true,
    visible: true,
    supports_point_attributes: true,
    supports_buffer_analysis: true,
    supports_nearest_feature: true,
    supports_boundary_check: true,
    default_attribute_col: 'ward_number',
  },
  {
    layer_id: 'tn_cadastral_parcels',
    layer_name: 'Cadastral Revenue Survey Parcels',
    category: 'REVENUE',
    source: 'TNGIS / Directorate of Survey & Settlement',
    last_updated: '2026-05-15',
    status: 'ACTIVE',
    opacity: 0.90,
    description: 'Revenue department survey land parcels, sub-division boundaries, and field measurement books (FMB).',
    enabled: true,
    visible: true,
    supports_point_attributes: true,
    supports_buffer_analysis: true,
    supports_nearest_feature: true,
    supports_boundary_check: true,
    default_attribute_col: 'survey_no',
  },
  {
    layer_id: 'tn_highways_major_roads',
    layer_name: 'Major Roads & Highway Network',
    category: 'INFRASTRUCTURE',
    source: 'TNGIS / Highways & Minor Ports Dept',
    last_updated: '2026-04-10',
    status: 'ACTIVE',
    opacity: 0.80,
    description: 'State highways, arterial urban corridors, and road width classifications.',
    enabled: true,
    visible: true,
    supports_point_attributes: true,
    supports_buffer_analysis: true,
    supports_nearest_feature: true,
    supports_boundary_check: false,
    default_attribute_col: 'road_name',
  },
  {
    layer_id: 'tn_water_bodies_crz',
    layer_name: 'Waterbodies & CRZ Wetland Buffer',
    category: 'ENVIRONMENTAL',
    source: 'TNGIS / Water Resources Department (WRD)',
    last_updated: '2026-05-20',
    status: 'ACTIVE',
    opacity: 0.75,
    description: 'Ecology layers including Eri/Kulam tanks, canals, rivers, and coastal regulation zones.',
    enabled: true,
    visible: true,
    supports_point_attributes: true,
    supports_buffer_analysis: true,
    supports_nearest_feature: true,
    supports_boundary_check: true,
    default_attribute_col: 'waterbody_name',
  },
  {
    layer_id: 'tn_commercial_zones',
    layer_name: 'Zoning & Master Plan Usage',
    category: 'ZONING',
    source: 'TNGIS / CMDA & DTCP Master Plans',
    last_updated: '2026-03-30',
    status: 'ACTIVE',
    opacity: 0.70,
    description: 'Designated Master Plan usage categories (Commercial, Mixed Residential, Industrial).',
    enabled: true,
    visible: true,
    supports_point_attributes: true,
    supports_buffer_analysis: true,
    supports_nearest_feature: true,
    supports_boundary_check: true,
    default_attribute_col: 'zone_classification',
  },
  {
    layer_id: 'tn_public_facilities',
    layer_name: 'Government Facilities & Public Assets',
    category: 'UTILITIES',
    source: 'TNGIS / TNeGA Spatial Asset Repository',
    last_updated: '2026-06-10',
    status: 'ACTIVE',
    opacity: 0.85,
    description: 'Schools, hospitals, bus terminals, metro stations, and civic service hubs.',
    enabled: true,
    visible: true,
    supports_point_attributes: true,
    supports_buffer_analysis: true,
    supports_nearest_feature: true,
    supports_boundary_check: false,
    default_attribute_col: 'facility_name',
  },
];

const LAYERS_STORAGE_KEY = 'unikorn360_gis_layers';

export function getGISLayers(): GISLayerConfig[] {
  try {
    const saved = localStorage.getItem(LAYERS_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Failed to parse GIS layers from localStorage', e);
  }
  return DEFAULT_GIS_LAYERS;
}

export function saveGISLayers(layers: GISLayerConfig[]): void {
  localStorage.setItem(LAYERS_STORAGE_KEY, JSON.stringify(layers));
}

export function addOrUpdateGISLayer(layer: GISLayerConfig): GISLayerConfig[] {
  const current = getGISLayers();
  const idx = current.findIndex(l => l.layer_id === layer.layer_id);
  let updated: GISLayerConfig[];
  if (idx >= 0) {
    updated = [...current];
    updated[idx] = layer;
  } else {
    updated = [...current, layer];
  }
  saveGISLayers(updated);
  return updated;
}
