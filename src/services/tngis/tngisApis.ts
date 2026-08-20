import { executeTNGISRequest, TNGISResponse } from './tngisClient';
import { TN_ADMIN_DATA, DistrictData } from './tngisSyntheticData';

// API 1: District Administrative Data
export async function getDistricts(): Promise<TNGISResponse<Array<{ district_code: string; district_name: string; lgd_code: string }>>> {
  const cacheKey = 'tngis_admin_districts';
  return executeTNGISRequest({
    method: 'POST',
    endpoint: '/v1/getAdminDropDown',
    baseUrlType: 'generic',
    body: {
      case: 'district',
      filter_code: 'lgd_code',
    },
    cacheKey,
    cacheTtlMs: 24 * 60 * 60 * 1000, // 24h
  });
}

// API 2: Taluk Administrative Data
export async function getTaluks(districtLgdCode: string): Promise<TNGISResponse<Array<{ taluk_code: string; taluk_name: string; lgd_code: string }>>> {
  const cacheKey = `tngis_admin_taluks_${districtLgdCode}`;
  return executeTNGISRequest({
    method: 'POST',
    endpoint: '/v1/getAdminDropDown',
    baseUrlType: 'generic',
    body: {
      case: 'taluk',
      district: districtLgdCode,
      filter_code: 'lgd_code',
    },
    cacheKey,
    cacheTtlMs: 24 * 60 * 60 * 1000,
  });
}

// API 3: Revenue Village Administrative Data
export async function getVillages(districtLgdCode: string, talukLgdCode: string): Promise<TNGISResponse<Array<{ village_code: string; village_name: string; lgd_code: string }>>> {
  const cacheKey = `tngis_admin_villages_${districtLgdCode}_${talukLgdCode}`;
  return executeTNGISRequest({
    method: 'POST',
    endpoint: '/v1/getAdminDropDown',
    baseUrlType: 'generic',
    body: {
      case: 'village',
      district: districtLgdCode,
      taluk: talukLgdCode,
      filter_code: 'lgd_code',
    },
    cacheKey,
    cacheTtlMs: 24 * 60 * 60 * 1000,
  });
}

// API 4: District Spatial Extent
export async function getDistrictExtent(districtLgdCode: string = 'all'): Promise<TNGISResponse<{ extent: [number, number, number, number]; min_lat?: number; max_lat?: number; min_lon?: number; max_lon?: number }>> {
  const cacheKey = `tngis_extent_dist_${districtLgdCode}`;
  return executeTNGISRequest({
    method: 'GET',
    endpoint: '/v1/get_extent',
    baseUrlType: 'generic',
    params: {
      initLevel: 1,
      filter_code: 'lgd_code',
      district: districtLgdCode,
    },
    cacheKey,
    cacheTtlMs: 24 * 60 * 60 * 1000,
  });
}

// Alias exports for hierarchy
export const getDistrictHierarchy = getDistricts;
export const getTalukHierarchy = getTaluks;
export const getVillageHierarchy = getVillages;

// API 5: Taluk Spatial Extent
export async function getTalukExtent(districtOrTalukLgdCode: string, talukLgdCode?: string): Promise<TNGISResponse<{ extent: [number, number, number, number] }>> {
  const dist = talukLgdCode ? districtOrTalukLgdCode : '571';
  const taluk = talukLgdCode || districtOrTalukLgdCode;
  const cacheKey = `tngis_extent_taluk_${dist}_${taluk}`;
  return executeTNGISRequest({
    method: 'GET',
    endpoint: '/v1/get_extent',
    baseUrlType: 'generic',
    params: {
      initLevel: 2,
      filter_code: 'lgd_code',
      district: dist,
      taluk: taluk,
    },
    cacheKey,
    cacheTtlMs: 24 * 60 * 60 * 1000,
  });
}

// API 6: Revenue Village Spatial Extent
export async function getVillageExtent(districtOrVillageLgdCode: string, talukLgdCode?: string, villageLgdCode?: string): Promise<TNGISResponse<{ extent: [number, number, number, number] }>> {
  const dist = villageLgdCode ? districtOrVillageLgdCode : '571';
  const taluk = villageLgdCode ? (talukLgdCode || '5543') : '5543';
  const village = villageLgdCode || talukLgdCode || districtOrVillageLgdCode;
  const cacheKey = `tngis_extent_village_${dist}_${taluk}_${village}`;
  return executeTNGISRequest({
    method: 'GET',
    endpoint: '/v1/get_extent',
    baseUrlType: 'generic',
    params: {
      initLevel: 3,
      filter_code: 'lgd_code',
      district: dist,
      taluk: taluk,
      village: village,
    },
    cacheKey,
    cacheTtlMs: 24 * 60 * 60 * 1000,
  });
}

// API 7: GIS Attributes for Coordinate
export async function getGISAttributes(layerId: string, latitude: number, longitude: number): Promise<TNGISResponse<Record<string, any>>> {
  const roundedLat = latitude.toFixed(5);
  const roundedLon = longitude.toFixed(5);
  const cacheKey = `tngis_attrs_${layerId}_${roundedLat}_${roundedLon}`;

  return executeTNGISRequest({
    method: 'POST',
    endpoint: '/v1/attributes',
    baseUrlType: 'generic',
    body: {
      case: 'gis_attributes',
      layer_id: layerId,
      latitude,
      longitude,
    },
    cacheKey,
    cacheTtlMs: 60 * 1000, // 1 min cache for coordinates
  });
}

// API 8: Multi-Feature GIS Attributes / Buffer Analysis
export async function getBufferAttributes(layerId: string, latitude: number, longitude: number, bufferDistance: number): Promise<TNGISResponse<{
  features: Array<{
    object_id: string;
    feature_name: string;
    distance_meters: number;
    latitude?: number;
    longitude?: number;
    attributes: Record<string, any>;
  }>;
  total_count: number;
  buffer_radius_meters: number;
}>> {
  const roundedLat = latitude.toFixed(5);
  const roundedLon = longitude.toFixed(5);
  const cacheKey = `tngis_buffer_${layerId}_${roundedLat}_${roundedLon}_${bufferDistance}`;

  return executeTNGISRequest({
    method: 'POST',
    endpoint: '/v1/attributes',
    baseUrlType: 'generic',
    body: {
      case: 'multi_feature_gis_attributes',
      layer_id: layerId,
      latitude,
      longitude,
      buffer_distance: bufferDistance,
    },
    cacheKey,
    cacheTtlMs: 60 * 1000,
  });
}

// API 9: Nearest Feature
export async function getNearestFeature(layerId: string, latitude: number, longitude: number, featureCount: number = 1): Promise<TNGISResponse<{
  features: Array<{
    rank: number;
    object_id: string;
    layer_id: string;
    layer_name?: string;
    latitude: number;
    longitude: number;
    distance_meters: number;
    attributes: Record<string, any>;
  }>;
}>> {
  const roundedLat = latitude.toFixed(5);
  const roundedLon = longitude.toFixed(5);
  const cacheKey = `tngis_nearest_${layerId}_${roundedLat}_${roundedLon}_${featureCount}`;

  return executeTNGISRequest({
    method: 'POST',
    endpoint: '/v1/nearest_feature',
    baseUrlType: 'generic',
    body: {
      layer_id: layerId,
      latitude,
      longitude,
      feature_count: featureCount,
    },
    cacheKey,
    cacheTtlMs: 60 * 1000,
  });
}

// API 10: Inside Boundary Check
export async function getInsideBoundary(
  layerId: string,
  latitude: number,
  longitude: number,
  attributeColumn: string,
  attributeValue: string
): Promise<TNGISResponse<{
  is_inside: boolean;
  status_text: 'Inside boundary' | 'Not inside boundary' | 'Unable to verify';
  matched_feature?: Record<string, any>;
  layer_id: string;
  checked_at: string;
}>> {
  const roundedLat = latitude.toFixed(5);
  const roundedLon = longitude.toFixed(5);
  const cacheKey = `tngis_inside_${layerId}_${roundedLat}_${roundedLon}_${attributeColumn}_${attributeValue}`;

  return executeTNGISRequest({
    method: 'POST',
    endpoint: '/v1/inside_boundary',
    baseUrlType: 'inside_boundary',
    body: {
      latitude,
      longitude,
      layer_id: layerId,
      attribute_column: attributeColumn,
      attribute_value: attributeValue,
    },
    cacheKey,
    cacheTtlMs: 60 * 1000,
  });
}
