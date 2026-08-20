/**
 * Geospatial measurement calculations for distance and area.
 */

export interface LatLngPoint {
  lat: number;
  lng: number;
}

// Earth radius in meters
const EARTH_RADIUS = 6378137;

/**
 * Calculates the Haversine distance between two coordinates in meters.
 */
export function calculateHaversineDistance(p1: LatLngPoint, p2: LatLngPoint): number {
  const dLat = ((p2.lat - p1.lat) * Math.PI) / 180;
  const dLng = ((p2.lng - p1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((p1.lat * Math.PI) / 180) *
      Math.cos((p2.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS * c;
}

/**
 * Calculates the total length of a multi-point path in meters.
 */
export function calculatePathLength(points: LatLngPoint[]): { meters: number; kilometers: number; formatted: string } {
  if (points.length < 2) {
    return { meters: 0, kilometers: 0, formatted: '0 m' };
  }

  let totalMeters = 0;
  for (let i = 0; i < points.length - 1; i++) {
    totalMeters += calculateHaversineDistance(points[i], points[i + 1]);
  }

  const kilometers = totalMeters / 1000;
  const formatted = totalMeters >= 1000 ? `${kilometers.toFixed(2)} km` : `${Math.round(totalMeters)} m`;
  return { meters: totalMeters, kilometers, formatted };
}

/**
 * Calculates the geodesic polygon area using spherical excess in square meters.
 */
export function calculatePolygonArea(points: LatLngPoint[]): {
  sqMeters: number;
  sqFeet: number;
  acres: number;
  formatted: string;
} {
  if (points.length < 3) {
    return { sqMeters: 0, sqFeet: 0, acres: 0, formatted: '0 sq.m' };
  }

  let total = 0;
  const numPoints = points.length;

  for (let i = 0; i < numPoints; i++) {
    const p1 = points[i];
    const p2 = points[(i + 1) % numPoints];

    const p1LatRad = (p1.lat * Math.PI) / 180;
    const p2LatRad = (p2.lat * Math.PI) / 180;
    const p1LngRad = (p1.lng * Math.PI) / 180;
    const p2LngRad = (p2.lng * Math.PI) / 180;

    total += (p2LngRad - p1LngRad) * (2 + Math.sin(p1LatRad) + Math.sin(p2LatRad));
  }

  const sqMeters = Math.abs((total * EARTH_RADIUS * EARTH_RADIUS) / 2.0);
  const sqFeet = sqMeters * 10.7639;
  const acres = sqMeters / 4046.86;

  let formatted = '';
  if (acres >= 1) {
    formatted = `${acres.toFixed(2)} acres (${Math.round(sqMeters).toLocaleString()} m²)`;
  } else if (sqMeters >= 10000) {
    formatted = `${(sqMeters / 10000).toFixed(2)} ha (${Math.round(sqMeters).toLocaleString()} m²)`;
  } else {
    formatted = `${Math.round(sqMeters).toLocaleString()} m² (${Math.round(sqFeet).toLocaleString()} sq.ft)`;
  }

  return {
    sqMeters,
    sqFeet,
    acres,
    formatted,
  };
}

/**
 * Formats coordinates for professional GIS display.
 */
export function formatCoordinates(lat: number, lng: number): {
  decimal: string;
  degreesLat: string;
  degreesLng: string;
  composite: string;
} {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';

  const absLat = Math.abs(lat);
  const absLng = Math.abs(lng);

  const latDeg = Math.floor(absLat);
  const latMin = Math.floor((absLat - latDeg) * 60);
  const latSec = ((absLat - latDeg - latMin / 60) * 3600).toFixed(1);

  const lngDeg = Math.floor(absLng);
  const lngMin = Math.floor((absLng - lngDeg) * 60);
  const lngSec = ((absLng - lngDeg - lngMin / 60) * 3600).toFixed(1);

  return {
    decimal: `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
    degreesLat: `${latDeg}° ${latMin}' ${latSec}" ${latDir}`,
    degreesLng: `${lngDeg}° ${lngMin}' ${lngSec}" ${lngDir}`,
    composite: `${lat.toFixed(6)}° ${latDir}, ${lng.toFixed(6)}° ${lngDir}`,
  };
}
