import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import L from 'leaflet';
import { Property, GISLayerConfig, BasemapProviderConfig } from '../../types';
import { useProperties } from '../../context/PropertyContext';
import { getGISLayers, saveGISLayers } from '../../services/tngis/tngisLayers';
import { getRegisteredBasemaps, getDefaultBasemap, getBasemapById } from '../../services/map/basemapRegistry';
import { calculatePathLength, calculatePolygonArea, formatCoordinates, LatLngPoint } from './MapMeasurements';
import { TN_ADMIN_DATA } from '../../services/tngis/tngisSyntheticData';
import { 
  getDistrictExtent, 
  getTalukExtent, 
  getVillageExtent, 
  getGISAttributes,
  getBufferAttributes 
} from '../../services/tngis/tngisApis';
import { 
  Layers, 
  Crosshair, 
  ZoomIn, 
  ZoomOut, 
  MapPin, 
  Compass, 
  Search,
  Sparkles,
  Info,
  Maximize2,
  Minimize2,
  Navigation,
  Ruler,
  Square,
  RotateCcw,
  Check,
  Copy,
  ChevronDown,
  Eye,
  EyeOff,
  Sliders,
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  Loader2,
  FileText,
  Map as MapIcon,
  Globe
} from 'lucide-react';

interface PropertyMapProps {
  properties: Property[];
  selectedProperty: Property | null;
  onSelectProperty: (property: Property) => void;
  onCreateAtCoordinates?: (lat: number, lon: number) => void;
  onOpenPropertyIntelligence?: (property: Property) => void;
  showBuffersForSelected?: boolean;
  bufferRadiusMeters?: number;
  highlightedFeatures?: Array<{ 
    lat: number; 
    lon: number; 
    name: string; 
    distance: number; 
    layer_id?: string;
    object_id?: string;
    attributes?: Record<string, any>;
  }>;
  height?: string;
  className?: string;
  showAdminNavigation?: boolean;
}

export const PropertyMap: React.FC<PropertyMapProps> = ({
  properties,
  selectedProperty,
  onSelectProperty,
  onCreateAtCoordinates,
  onOpenPropertyIntelligence,
  showBuffersForSelected = true,
  bufferRadiusMeters = 100,
  highlightedFeatures = [],
  height = 'calc(100vh - 12rem)',
  className = '',
  showAdminNavigation = true,
}) => {
  // DOM & Leaflet Refs
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapWrapperRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const baseTileLayerRef = useRef<L.TileLayer | null>(null);
  
  // Layer Groups
  const adminExtentLayerRef = useRef<L.LayerGroup | null>(null);
  const bufferLayerRef = useRef<L.LayerGroup | null>(null);
  const featuresLayerRef = useRef<L.LayerGroup | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const measurementLayerRef = useRef<L.LayerGroup | null>(null);
  const clickedPinLayerRef = useRef<L.LayerGroup | null>(null);

  // Property Context
  const { 
    mapViewport, 
    setMapViewport, 
    createPropertyFromCoordinates,
    selectedDistrictLgd,
    setSelectedDistrictLgd,
    selectedTalukLgd,
    setSelectedTalukLgd,
    selectedVillageLgd,
    setSelectedVillageLgd,
  } = useProperties();

  // Basemap State
  const [basemaps] = useState<BasemapProviderConfig[]>(getRegisteredBasemaps);
  const [activeBasemapId, setActiveBasemapId] = useState<string>('SATELLITE'); // Default: SATELLITE
  const [showBasemapSelector, setShowBasemapSelector] = useState(false);

  // GIS Overlay Layers State
  const [gisLayers, setGisLayers] = useState<GISLayerConfig[]>(() => getGISLayers());
  const [showLayerPanel, setShowLayerPanel] = useState(false);
  const [activeLayerTab, setActiveLayerTab] = useState<'VISIBILITY' | 'METADATA'>('VISIBILITY');

  // UI Interactive Tool States
  const [measureMode, setMeasureMode] = useState<'NONE' | 'DISTANCE' | 'AREA'>('NONE');
  const [measurePoints, setMeasurePoints] = useState<LatLngPoint[]>([]);
  const [measureResultText, setMeasureResultText] = useState<string>('');
  
  const [clickedCoord, setClickedCoord] = useState<{ lat: number; lon: number } | null>(null);
  const [clickedAttributes, setClickedAttributes] = useState<Record<string, any> | null>(null);
  const [isLoadingAttributes, setIsLoadingAttributes] = useState(false);
  const [isCreatingPin, setIsCreatingPin] = useState(false);

  const [cursorCoords, setCursorCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFeedback, setSearchFeedback] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [showLegend, setShowLegend] = useState(true);

  // Administrative Navigation State
  const currentDistrict = useMemo(() => 
    TN_ADMIN_DATA.find(d => d.lgd_code === selectedDistrictLgd) || TN_ADMIN_DATA[0],
    [selectedDistrictLgd]
  );
  const talukOptions = currentDistrict.taluks;
  const currentTaluk = useMemo(() => 
    talukOptions.find(t => t.lgd_code === selectedTalukLgd) || talukOptions[0],
    [talukOptions, selectedTalukLgd]
  );
  const villageOptions = currentTaluk?.villages || [];
  const currentVillage = useMemo(() => 
    villageOptions.find(v => v.lgd_code === selectedVillageLgd) || villageOptions[0],
    [villageOptions, selectedVillageLgd]
  );

  // 1. Initialize Leaflet Map Instance
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const defaultBm = getBasemapById(activeBasemapId);

      const map = L.map(mapContainerRef.current, {
        center: mapViewport.center,
        zoom: mapViewport.zoom,
        zoomControl: false,
        attributionControl: false,
      });

      // Add default basemap tile layer (Satellite by default)
      const tileLayer = L.tileLayer(defaultBm.url, {
        maxZoom: defaultBm.maxZoom || 19,
        subdomains: defaultBm.subdomains || 'abc',
        attribution: defaultBm.attribution,
      }).addTo(map);

      baseTileLayerRef.current = tileLayer;

      // Add custom layer groups
      adminExtentLayerRef.current = L.layerGroup().addTo(map);
      bufferLayerRef.current = L.layerGroup().addTo(map);
      featuresLayerRef.current = L.layerGroup().addTo(map);
      markersLayerRef.current = L.layerGroup().addTo(map);
      clickedPinLayerRef.current = L.layerGroup().addTo(map);
      measurementLayerRef.current = L.layerGroup().addTo(map);

      // Event: Mouse move for coordinate readout (debounced)
      let lastMoveTime = 0;
      map.on('mousemove', (e: L.LeafletMouseEvent) => {
        const now = Date.now();
        if (now - lastMoveTime > 40) {
          lastMoveTime = now;
          setCursorCoords({ lat: e.latlng.lat, lng: e.latlng.lng });
        }
      });

      // Event: Map click handling
      map.on('click', async (e: L.LeafletMouseEvent) => {
        const { lat, lng } = e.latlng;
        const roundedLat = Number(lat.toFixed(6));
        const roundedLng = Number(lng.toFixed(6));

        // If in measurement mode, append point
        if (measureModeRef.current !== 'NONE') {
          handleMeasurementMapClick({ lat: roundedLat, lng: roundedLng });
          return;
        }

        // Standard map click: Drop location pin & inspect point
        setClickedCoord({ lat: roundedLat, lon: roundedLng });
        setIsLoadingAttributes(true);
        try {
          const res = await getGISAttributes('tn_cadastral_parcels', roundedLat, roundedLng);
          setClickedAttributes(res.data || null);
        } catch (err) {
          console.warn('Failed to fetch GIS attributes on click', err);
          setClickedAttributes(null);
        } finally {
          setIsLoadingAttributes(false);
        }
      });

      mapInstanceRef.current = map;
    }

    return () => {
      // Map cleanup if required
    };
  }, []);

  // Measurement mode ref to avoid stale closures in map click handler
  const measureModeRef = useRef(measureMode);
  useEffect(() => {
    measureModeRef.current = measureMode;
  }, [measureMode]);

  // 2. Basemap Switcher Effect
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;
    const bm = getBasemapById(activeBasemapId);

    if (baseTileLayerRef.current) {
      map.removeLayer(baseTileLayerRef.current);
    }

    const newTileLayer = L.tileLayer(bm.url, {
      maxZoom: bm.maxZoom || 19,
      subdomains: bm.subdomains || 'abc',
      attribution: bm.attribution,
    }).addTo(map);

    // Send tile layer to back behind vector overlays
    newTileLayer.bringToBack();
    baseTileLayerRef.current = newTileLayer;
  }, [activeBasemapId]);

  // 3. Viewport and Bounds Updates
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;
    if (mapViewport.bounds) {
      const [minLon, minLat, maxLon, maxLat] = mapViewport.bounds;
      map.fitBounds(
        [
          [minLat, minLon],
          [maxLat, maxLon],
        ],
        { padding: [45, 45], maxZoom: 17, animate: true }
      );
    } else {
      map.setView(mapViewport.center, mapViewport.zoom, { animate: true });
    }
  }, [mapViewport]);

  // 4. Render Administrative Jurisdiction Extent Outline
  useEffect(() => {
    if (!mapInstanceRef.current || !adminExtentLayerRef.current) return;
    const adminGroup = adminExtentLayerRef.current;
    adminGroup.clearLayers();

    if (mapViewport.bounds) {
      const [minLon, minLat, maxLon, maxLat] = mapViewport.bounds;
      const boundsRect = L.rectangle(
        [
          [minLat, minLon],
          [maxLat, maxLon],
        ],
        {
          color: '#3ECF8E',
          weight: 1.5,
          dashArray: '5, 5',
          fillColor: '#3ECF8E',
          fillOpacity: 0.04,
          interactive: false,
        }
      );
      adminGroup.addLayer(boundsRect);
    }
  }, [mapViewport.bounds]);

  // 5. Render Property Markers
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;
    const markersGroup = markersLayerRef.current;
    markersGroup.clearLayers();

    // Render properties up to 400 visible items for performance
    const visibleProps = properties.slice(0, 400);

    visibleProps.forEach((prop) => {
      const isSelected = selectedProperty?.id === prop.id;
      const isHighRisk = prop.intelligence_score >= 50;
      const isMediumRisk = prop.intelligence_score >= 30 && prop.intelligence_score < 50;
      const isVerified = prop.verification_status === 'VERIFIED';

      const color = isSelected
        ? '#3B82F6' // Vibrant Blue
        : isHighRisk
        ? '#EF4444' // Red
        : isMediumRisk
        ? '#F59E0B' // Amber
        : isVerified
        ? '#10B981' // Emerald
        : '#64748B'; // Slate

      const size = isSelected ? 32 : 22;

      const customIcon = L.divIcon({
        className: 'unikorn-property-marker',
        html: `
          <div style="
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            width: ${size}px;
            height: ${size}px;
          ">
            ${
              isSelected
                ? `<div style="
                    position: absolute;
                    width: ${size + 14}px;
                    height: ${size + 14}px;
                    border-radius: 50%;
                    background: rgba(59, 130, 246, 0.25);
                    border: 2px solid #3B82F6;
                    animation: pulse 2s infinite;
                  "></div>`
                : ''
            }
            <div style="
              background-color: ${color};
              width: ${size}px;
              height: ${size}px;
              border-radius: 50%;
              border: 2px solid #ffffff;
              box-shadow: 0 3px 10px rgba(0,0,0,0.5);
              display: flex;
              align-items: center;
              justify-content: center;
              color: white;
              font-size: ${isSelected ? '12px' : '10px'};
              font-weight: 800;
              cursor: pointer;
              transition: transform 0.15s ease;
            ">
              ${isSelected ? '★' : prop.intelligence_score > 0 ? prop.intelligence_score : '•'}
            </div>
          </div>
        `,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = L.marker([prop.latitude, prop.longitude], { icon: customIcon });

      marker.on('click', () => {
        onSelectProperty(prop);
      });

      // Quick hover tooltip
      marker.bindTooltip(
        `<div class="p-1 font-sans text-xs">
          <div class="font-bold text-slate-900">${prop.unikorn_property_id}</div>
          <div class="text-slate-600 truncate max-w-[200px]">${prop.owner_name}</div>
          <div class="text-[11px] text-slate-500 font-mono">${prop.door_number}, ${prop.survey_number}</div>
          <div class="mt-1 flex items-center justify-between gap-3 text-[10px] font-semibold">
            <span class="${isHighRisk ? 'text-red-600' : isMediumRisk ? 'text-amber-600' : 'text-emerald-600'}">
              Priority: ${prop.intelligence_score}/100
            </span>
            <span class="text-slate-400 font-mono">${prop.verification_status}</span>
          </div>
        </div>`,
        { direction: 'top', offset: [0, -12], opacity: 0.95 }
      );

      markersGroup.addLayer(marker);
    });
  }, [properties, selectedProperty]);

  // 6. Render Clicked Pin & Location Inspector Marker
  useEffect(() => {
    if (!mapInstanceRef.current || !clickedPinLayerRef.current) return;
    const pinGroup = clickedPinLayerRef.current;
    pinGroup.clearLayers();

    if (clickedCoord && measureMode === 'NONE') {
      const pinIcon = L.divIcon({
        className: 'clicked-pin-marker',
        html: `
          <div style="
            display: flex;
            flex-direction: column;
            align-items: center;
            transform: translate(-50%, -100%);
          ">
            <div style="
              background: #3ECF8E;
              color: black;
              padding: 4px 8px;
              border-radius: 4px;
              font-size: 10px;
              font-weight: 700;
              box-shadow: 0 2px 8px rgba(0,0,0,0.4);
              white-space: nowrap;
              border: 1px solid white;
              margin-bottom: 2px;
            ">
              ${clickedCoord.lat}, ${clickedCoord.lon}
            </div>
            <div style="
              width: 14px;
              height: 14px;
              background: #3ECF8E;
              border: 2px solid white;
              border-radius: 50%;
              box-shadow: 0 2px 6px rgba(0,0,0,0.4);
            "></div>
          </div>
        `,
        iconSize: [0, 0],
      });

      const pinMarker = L.marker([clickedCoord.lat, clickedCoord.lon], { icon: pinIcon });
      pinGroup.addLayer(pinMarker);
    }
  }, [clickedCoord, measureMode]);

  // 7. Render Surroundings Analysis Buffer Circle
  useEffect(() => {
    if (!mapInstanceRef.current || !bufferLayerRef.current) return;
    const bufferGroup = bufferLayerRef.current;
    bufferGroup.clearLayers();

    if (selectedProperty && showBuffersForSelected) {
      // Outer radial buffer polygon
      const circle = L.circle([selectedProperty.latitude, selectedProperty.longitude], {
        radius: bufferRadiusMeters,
        color: '#3B82F6',
        fillColor: '#3B82F6',
        fillOpacity: 0.14,
        weight: 1.75,
        dashArray: '6, 6',
      });

      circle.bindTooltip(
        `<div class="text-[11px] font-semibold text-blue-900 bg-white/90 px-1.5 py-0.5 rounded shadow">
          TNGIS Multi-Feature Buffer: ${bufferRadiusMeters}m
        </div>`,
        { permanent: false, direction: 'center' }
      );
      bufferGroup.addLayer(circle);

      // Selected Center Coordinate Dot
      const centerPin = L.circleMarker([selectedProperty.latitude, selectedProperty.longitude], {
        radius: 5,
        color: '#ffffff',
        fillColor: '#3B82F6',
        fillOpacity: 1,
        weight: 2,
      });
      bufferGroup.addLayer(centerPin);
    }
  }, [selectedProperty, showBuffersForSelected, bufferRadiusMeters]);

  // 8. Render Highlighted Nearest / Surrounding Features
  useEffect(() => {
    if (!mapInstanceRef.current || !featuresLayerRef.current) return;
    const featGroup = featuresLayerRef.current;
    featGroup.clearLayers();

    if (highlightedFeatures.length > 0 && selectedProperty) {
      highlightedFeatures.forEach((feat, idx) => {
        const featMarker = L.circleMarker([feat.lat, feat.lon], {
          radius: 9,
          color: '#ffffff',
          fillColor: '#8B5CF6', // Purple
          fillOpacity: 0.9,
          weight: 2,
        });

        featMarker.bindTooltip(
          `<div class="text-xs font-sans">
            <div class="font-bold text-purple-700">#${idx + 1} ${feat.name}</div>
            <div class="text-slate-600">Distance: <span class="font-mono font-bold">${feat.distance}m</span></div>
            ${feat.layer_id ? `<div class="text-[10px] text-slate-400 font-mono">${feat.layer_id}</div>` : ''}
          </div>`,
          { permanent: true, direction: 'right', offset: [10, 0], className: 'gis-feature-tooltip' }
        );

        featMarker.on('click', () => {
          mapInstanceRef.current?.setView([feat.lat, feat.lon], 18, { animate: true });
        });

        featGroup.addLayer(featMarker);

        // Draw distance line from selected property to POI
        const line = L.polyline(
          [
            [selectedProperty.latitude, selectedProperty.longitude],
            [feat.lat, feat.lon],
          ],
          {
            color: '#A78BFA',
            weight: 2,
            dashArray: '4, 6',
          }
        );
        featGroup.addLayer(line);
      });
    }
  }, [highlightedFeatures, selectedProperty]);

  // 9. Interactive Measurement Layer Rendering
  const handleMeasurementMapClick = useCallback((point: LatLngPoint) => {
    setMeasurePoints((prev) => {
      const next = [...prev, point];
      if (measureModeRef.current === 'DISTANCE') {
        const pathLen = calculatePathLength(next);
        setMeasureResultText(`Distance: ${pathLen.formatted} (${next.length} points)`);
      } else if (measureModeRef.current === 'AREA') {
        const areaCalc = calculatePolygonArea(next);
        setMeasureResultText(`Area: ${areaCalc.formatted} (${next.length} vertices)`);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || !measurementLayerRef.current) return;
    const mGroup = measurementLayerRef.current;
    mGroup.clearLayers();

    if (measurePoints.length === 0) return;

    // Draw vertex points
    measurePoints.forEach((p, idx) => {
      const ptMarker = L.circleMarker([p.lat, p.lng], {
        radius: 6,
        color: '#ffffff',
        fillColor: '#F59E0B',
        fillOpacity: 1,
        weight: 2,
      });
      ptMarker.bindTooltip(`Point #${idx + 1}`, { direction: 'top', offset: [0, -6] });
      mGroup.addLayer(ptMarker);
    });

    if (measureMode === 'DISTANCE' && measurePoints.length >= 2) {
      const latlngs: L.LatLngExpression[] = measurePoints.map(p => [p.lat, p.lng]);
      const polyline = L.polyline(latlngs, {
        color: '#F59E0B',
        weight: 3,
        dashArray: '5, 5',
      });
      mGroup.addLayer(polyline);
    } else if (measureMode === 'AREA' && measurePoints.length >= 3) {
      const latlngs: L.LatLngExpression[] = measurePoints.map(p => [p.lat, p.lng]);
      const polygon = L.polygon(latlngs, {
        color: '#F59E0B',
        fillColor: '#F59E0B',
        fillOpacity: 0.2,
        weight: 2.5,
      });
      mGroup.addLayer(polygon);
    }
  }, [measurePoints, measureMode]);

  // Measurement Reset & Toggle
  const startMeasurement = (mode: 'DISTANCE' | 'AREA') => {
    setMeasureMode(mode);
    setMeasurePoints([]);
    setMeasureResultText(mode === 'DISTANCE' ? 'Click on map to start measuring distance' : 'Click 3+ points on map to measure area');
    setClickedCoord(null);
  };

  const cancelMeasurement = () => {
    setMeasureMode('NONE');
    setMeasurePoints([]);
    setMeasureResultText('');
  };

  // 10. Search & Geolocation Handlers
  const handleLocationSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFeedback(null);
    if (!searchQuery.trim() || !mapInstanceRef.current) return;

    const trimmed = searchQuery.trim();
    // Check if input is lat, lon
    const coordParts = trimmed.split(/[\s,]+/).map(s => parseFloat(s));
    if (coordParts.length === 2 && !isNaN(coordParts[0]) && !isNaN(coordParts[1])) {
      const [lat, lon] = coordParts;
      if (lat >= 8.0 && lat <= 14.0 && lon >= 76.0 && lon <= 81.0) {
        mapInstanceRef.current.setView([lat, lon], 17, { animate: true });
        setClickedCoord({ lat, lon });
        setSearchFeedback(`Jumped to coordinates: ${lat.toFixed(5)}, ${lon.toFixed(5)}`);
        return;
      } else {
        mapInstanceRef.current.setView([lat, lon], 16, { animate: true });
        setClickedCoord({ lat, lon });
        setSearchFeedback(`Coordinates centered`);
        return;
      }
    }

    // Check against Tamil Nadu Administrative places
    const lower = trimmed.toLowerCase();
    for (const dist of TN_ADMIN_DATA) {
      if (dist.district_name.toLowerCase().includes(lower)) {
        setSelectedDistrictLgd(dist.lgd_code);
        mapInstanceRef.current.setView(dist.center, 13, { animate: true });
        setSearchFeedback(`District found: ${dist.district_name}`);
        return;
      }
      for (const taluk of dist.taluks) {
        if (taluk.taluk_name.toLowerCase().includes(lower)) {
          setSelectedDistrictLgd(dist.lgd_code);
          setSelectedTalukLgd(taluk.lgd_code);
          mapInstanceRef.current.setView(taluk.center, 15, { animate: true });
          setSearchFeedback(`Taluk found: ${taluk.taluk_name} (${dist.district_name})`);
          return;
        }
        for (const vill of taluk.villages) {
          if (vill.village_name.toLowerCase().includes(lower)) {
            setSelectedDistrictLgd(dist.lgd_code);
            setSelectedTalukLgd(taluk.lgd_code);
            setSelectedVillageLgd(vill.lgd_code);
            mapInstanceRef.current.setView(vill.center, 16, { animate: true });
            setSearchFeedback(`Village/Ward found: ${vill.village_name}`);
            return;
          }
        }
      }
    }

    setSearchFeedback('Location not found in local index. Enter coordinates (e.g. 13.036, 80.268)');
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        const { latitude, longitude, accuracy } = pos.coords;
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([latitude, longitude], 17, { animate: true });
          
          // Drop temporary accuracy halo
          const halo = L.circle([latitude, longitude], {
            radius: Math.max(accuracy, 20),
            color: '#3B82F6',
            fillColor: '#3B82F6',
            fillOpacity: 0.15,
            weight: 1.5,
          }).addTo(mapInstanceRef.current);

          setTimeout(() => {
            mapInstanceRef.current?.removeLayer(halo);
          }, 8000);
        }
        setClickedCoord({ lat: Number(latitude.toFixed(6)), lon: Number(longitude.toFixed(6)) });
      },
      (err) => {
        setIsLocating(false);
        console.warn('Geolocation error', err);
        // Fallback to Chennai Center
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([13.0360, 80.2680], 15, { animate: true });
        }
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const toggleFullscreen = () => {
    if (!mapWrapperRef.current) return;
    if (!document.fullscreenElement) {
      mapWrapperRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
        setTimeout(() => mapInstanceRef.current?.invalidateSize(), 200);
      }).catch(err => console.warn('Fullscreen error', err));
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
        setTimeout(() => mapInstanceRef.current?.invalidateSize(), 200);
      }).catch(err => console.warn('Exit fullscreen error', err));
    }
  };

  // 11. Administrative Dropdown Change Handlers
  const handleDistrictChange = async (distLgd: string) => {
    setSelectedDistrictLgd(distLgd);
    const dObj = TN_ADMIN_DATA.find(d => d.lgd_code === distLgd);
    if (dObj && dObj.taluks.length > 0) {
      setSelectedTalukLgd(dObj.taluks[0].lgd_code);
      if (dObj.taluks[0].villages.length > 0) {
        setSelectedVillageLgd(dObj.taluks[0].villages[0].lgd_code);
      }
    }
    // Call TNGIS API 4 (District Extent)
    try {
      const extentRes = await getDistrictExtent(distLgd);
      if (extentRes.data?.extent && mapInstanceRef.current) {
        const [minLon, minLat, maxLon, maxLat] = extentRes.data.extent;
        mapInstanceRef.current.fitBounds([
          [minLat, minLon],
          [maxLat, maxLon],
        ], { padding: [40, 40], animate: true });
      }
    } catch (e) {
      console.warn('Extent fetch error', e);
    }
  };

  const handleTalukChange = async (talukLgd: string) => {
    setSelectedTalukLgd(talukLgd);
    const tObj = talukOptions.find(t => t.lgd_code === talukLgd);
    if (tObj && tObj.villages.length > 0) {
      setSelectedVillageLgd(tObj.villages[0].lgd_code);
    }
    // Call TNGIS API 5 (Taluk Extent)
    try {
      const extentRes = await getTalukExtent(selectedDistrictLgd, talukLgd);
      if (extentRes.data?.extent && mapInstanceRef.current) {
        const [minLon, minLat, maxLon, maxLat] = extentRes.data.extent;
        mapInstanceRef.current.fitBounds([
          [minLat, minLon],
          [maxLat, maxLon],
        ], { padding: [40, 40], animate: true });
      }
    } catch (e) {
      console.warn('Extent fetch error', e);
    }
  };

  const handleVillageChange = async (villLgd: string) => {
    setSelectedVillageLgd(villLgd);
    // Call TNGIS API 6 (Village Extent)
    try {
      const extentRes = await getVillageExtent(selectedDistrictLgd, selectedTalukLgd, villLgd);
      if (extentRes.data?.extent && mapInstanceRef.current) {
        const [minLon, minLat, maxLon, maxLat] = extentRes.data.extent;
        mapInstanceRef.current.fitBounds([
          [minLat, minLon],
          [maxLat, maxLon],
        ], { padding: [40, 40], animate: true });
      }
    } catch (e) {
      console.warn('Extent fetch error', e);
    }
  };

  // 12. Create Property at Coordinate Pin
  const handleCreatePropertyAtPoint = async () => {
    if (!clickedCoord) return;
    setIsCreatingPin(true);
    try {
      if (onCreateAtCoordinates) {
        onCreateAtCoordinates(clickedCoord.lat, clickedCoord.lon);
      } else {
        const newProp = await createPropertyFromCoordinates(clickedCoord.lat, clickedCoord.lon);
        onSelectProperty(newProp);
      }
      setClickedCoord(null);
    } finally {
      setIsCreatingPin(false);
    }
  };

  // Copy coordinates helper
  const handleCopyCoordinates = () => {
    if (!cursorCoords && !clickedCoord) return;
    const target = clickedCoord || cursorCoords;
    if (!target) return;
    const formatted = `${target.lat.toFixed(6)}, ${'lng' in target ? target.lng.toFixed(6) : (target as any).lon.toFixed(6)}`;
    navigator.clipboard.writeText(formatted);
    setCopiedCoords(true);
    setTimeout(() => setCopiedCoords(false), 2000);
  };

  return (
    <div 
      ref={mapWrapperRef} 
      className={`relative w-full rounded-xl overflow-hidden border border-slate-200 shadow-md bg-slate-100 select-none flex flex-col font-sans ${className}`} 
      style={{ height }}
    >
      {/* ── TOP GIS NAVIGATION & CONTROL BAR ── */}
      <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        
        {/* Left: Administrative Extent Hierarchy & Search Omnibox */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2 max-w-full">
          
          {/* Administrative Hierarchy Dropdowns */}
          {showAdminNavigation && (
            <div className="hidden lg:flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-slate-200 shadow-md text-xs">
              <Compass className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
              
              {/* District */}
              <select
                value={selectedDistrictLgd}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className="bg-slate-50 text-slate-800 rounded-lg px-2 py-0.5 border border-slate-200 focus:outline-none focus:border-teal-500 text-[11px] font-medium cursor-pointer"
              >
                {TN_ADMIN_DATA.map(d => (
                  <option key={d.lgd_code} value={d.lgd_code}>{d.district_name}</option>
                ))}
              </select>

              <span className="text-slate-300">/</span>

              {/* Taluk */}
              <select
                value={selectedTalukLgd}
                onChange={(e) => handleTalukChange(e.target.value)}
                className="bg-slate-50 text-slate-800 rounded-lg px-2 py-0.5 border border-slate-200 focus:outline-none focus:border-teal-500 text-[11px] font-medium cursor-pointer"
              >
                {talukOptions.map(t => (
                  <option key={t.lgd_code} value={t.lgd_code}>{t.taluk_name}</option>
                ))}
              </select>

              <span className="text-slate-300">/</span>

              {/* Village */}
              <select
                value={selectedVillageLgd}
                onChange={(e) => handleVillageChange(e.target.value)}
                className="bg-slate-50 text-slate-800 rounded-lg px-2 py-0.5 border border-slate-200 focus:outline-none focus:border-teal-500 text-[11px] font-medium cursor-pointer max-w-[130px] truncate"
              >
                {villageOptions.map(v => (
                  <option key={v.lgd_code} value={v.lgd_code}>{v.village_name}</option>
                ))}
              </select>
            </div>
          )}

          {/* Location / Coordinate Search Omnibox */}
          <form onSubmit={handleLocationSearch} className="flex items-center bg-white/95 backdrop-blur-md rounded-xl shadow-md border border-slate-200 px-2.5 py-1.5 w-64 max-w-full">
            <Search className="w-3.5 h-3.5 text-slate-400 mr-2 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search lat, lon or ward name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent font-medium"
            />
          </form>
        </div>

        {/* Right: Quick Action Controls */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          
          {/* Basemap Switcher Button */}
          <button
            onClick={() => {
              setShowBasemapSelector(!showBasemapSelector);
              setShowLayerPanel(false);
            }}
            title="Basemap System"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold shadow-md transition border cursor-pointer ${
              showBasemapSelector
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-white/95 text-slate-700 hover:bg-slate-50 border-slate-200'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-mono uppercase tracking-wider text-[11px]">
              {basemaps.find(b => b.id === activeBasemapId)?.name.split(' ')[0] || 'Basemap'}
            </span>
          </button>

          {/* GIS Overlays Layer Manager */}
          <button
            onClick={() => {
              setShowLayerPanel(!showLayerPanel);
              setShowBasemapSelector(false);
            }}
            title="TNGIS Overlay Layers"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold shadow-md transition border cursor-pointer ${
              showLayerPanel
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-white/95 text-slate-700 hover:bg-slate-50 border-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-mono uppercase tracking-wider text-[11px]">
              Overlays ({gisLayers.filter(l => l.visible !== false).length})
            </span>
          </button>

          {/* Measurement Tools Dropdown */}
          <div className="flex items-center bg-white/95 backdrop-blur-md rounded-xl border border-slate-200 shadow-md p-0.5">
            <button
              onClick={() => measureMode === 'DISTANCE' ? cancelMeasurement() : startMeasurement('DISTANCE')}
              title="Measure Distance"
              className={`p-1.5 rounded-lg text-xs transition cursor-pointer ${
                measureMode === 'DISTANCE'
                  ? 'bg-amber-500 text-white font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Ruler className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => measureMode === 'AREA' ? cancelMeasurement() : startMeasurement('AREA')}
              title="Measure Area"
              className={`p-1.5 rounded-lg text-xs transition cursor-pointer ${
                measureMode === 'AREA'
                  ? 'bg-amber-500 text-white font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Square className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Fullscreen Toggle */}
          <button
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Map'}
            className="p-1.5 bg-white/95 hover:bg-slate-50 rounded-xl shadow-md border border-slate-200 text-slate-700 transition cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* ── SEARCH FEEDBACK BANNER ── */}
      {searchFeedback && (
        <div className="absolute top-14 left-3 z-10 bg-white/95 text-xs text-teal-800 font-semibold px-3 py-1.5 rounded-lg border border-teal-200 shadow-md flex items-center gap-2 animate-in fade-in">
          <span>{searchFeedback}</span>
          <button onClick={() => setSearchFeedback(null)} className="text-slate-400 hover:text-slate-700 ml-1">✕</button>
        </div>
      )}

      {/* ── MEASUREMENT ACTIVE STATUS BAR ── */}
      {measureMode !== 'NONE' && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-20 bg-amber-50/95 border border-amber-300 text-amber-900 px-4 py-2 rounded-xl shadow-xl backdrop-blur-md flex items-center gap-3 text-xs animate-in slide-in-from-top-2">
          <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <div className="font-semibold">{measureResultText}</div>
          <div className="flex items-center gap-1.5 ml-2">
            {measurePoints.length > 0 && (
              <button
                onClick={() => setMeasurePoints([])}
                className="px-2 py-0.5 rounded bg-amber-100 hover:bg-amber-200 text-amber-800 text-[10px] font-mono border border-amber-300 cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              onClick={cancelMeasurement}
              className="px-2 py-0.5 rounded bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-bold cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* ── BASEMAP SELECTION MODAL DRAWER ── */}
      {showBasemapSelector && (
        <div className="absolute top-14 right-3 z-30 w-80 bg-white/98 backdrop-blur-md rounded-xl shadow-2xl border border-slate-200 p-4 animate-in fade-in">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <MapIcon className="w-4 h-4 text-teal-600" />
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Basemap Provider</h4>
            </div>
            <button onClick={() => setShowBasemapSelector(false)} className="text-xs text-slate-400 hover:text-slate-700 cursor-pointer">
              ✕
            </button>
          </div>

          <div className="space-y-2.5">
            {basemaps.map((bm) => {
              const isSelected = activeBasemapId === bm.id;
              return (
                <div
                  key={bm.id}
                  onClick={() => {
                    setActiveBasemapId(bm.id);
                    setShowBasemapSelector(false);
                  }}
                  className={`p-2.5 rounded-lg border transition cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'bg-teal-50 border-teal-500 text-slate-900 ring-1 ring-teal-500'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="w-12 h-12 rounded bg-slate-200 overflow-hidden flex-shrink-0 border border-slate-300">
                    {bm.thumbnailUrl ? (
                      <img src={bm.thumbnailUrl} alt={bm.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] font-mono text-slate-500">MAP</div>
                    )}
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <span>{bm.name}</span>
                        {bm.id === 'SATELLITE' && (
                          <span className="text-[9px] font-mono bg-teal-100 text-teal-800 px-1 rounded font-bold">DEFAULT</span>
                        )}
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-teal-600" />}
                    </div>
                    <div className="text-[10px] text-slate-500 leading-tight mt-1 line-clamp-2">{bm.description}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-200 text-[10px] text-slate-500 flex items-center gap-1.5">
            <Info className="w-3 h-3 text-teal-600 flex-shrink-0" />
            <span>BasemapProvider abstraction active. Authorized TNGIS WMS/WMTS endpoints can be registered directly.</span>
          </div>
        </div>
      )}

      {/* ── TNGIS GIS OVERLAY LAYERS DRAWER ── */}
      {showLayerPanel && (
        <div className="absolute top-14 right-3 z-30 w-88 max-w-[calc(100vw-2rem)] bg-white/98 backdrop-blur-md rounded-xl shadow-2xl border border-slate-200 p-4 animate-in fade-in">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-teal-600" />
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">TNGIS Spatial Overlays</h4>
            </div>
            <button onClick={() => setShowLayerPanel(false)} className="text-xs text-slate-400 hover:text-slate-700 cursor-pointer">
              ✕
            </button>
          </div>

          {/* Layer Panel Tabs */}
          <div className="flex items-center gap-2 mb-3 bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button
              onClick={() => setActiveLayerTab('VISIBILITY')}
              className={`flex-1 py-1 rounded text-[11px] font-semibold transition cursor-pointer ${
                activeLayerTab === 'VISIBILITY'
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Layer Visibility & Opacity
            </button>
            <button
              onClick={() => setActiveLayerTab('METADATA')}
              className={`flex-1 py-1 rounded text-[11px] font-semibold transition cursor-pointer ${
                activeLayerTab === 'METADATA'
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Source & Metadata
            </button>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {gisLayers.map((layer) => {
              const isVisible = layer.visible !== false;
              const opacity = layer.opacity ?? 0.85;

              return (
                <div key={layer.layer_id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        checked={isVisible}
                        onChange={(e) => {
                          const updated = gisLayers.map(l => 
                            l.layer_id === layer.layer_id ? { ...l, visible: e.target.checked } : l
                          );
                          setGisLayers(updated);
                          saveGISLayers(updated);
                        }}
                        className="mt-0.5 rounded text-teal-600 focus:ring-0 focus:outline-none cursor-pointer"
                      />
                      <div>
                        <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                          <span>{layer.layer_name}</span>
                          <span className="text-[9px] font-mono text-teal-800 bg-teal-50 border border-teal-200 px-1 rounded font-bold">
                            {layer.category}
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-500 leading-tight mt-0.5">{layer.description}</div>
                      </div>
                    </div>
                  </div>

                  {activeLayerTab === 'VISIBILITY' ? (
                    <div className="mt-2.5 pt-2 border-t border-slate-200 flex items-center justify-between gap-3">
                      <span className="text-[10px] text-slate-500 font-mono">Opacity: {Math.round(opacity * 100)}%</span>
                      <input
                        type="range"
                        min="0.1"
                        max="1"
                        step="0.05"
                        value={opacity}
                        onChange={(e) => {
                          const newOp = parseFloat(e.target.value);
                          const updated = gisLayers.map(l => 
                            l.layer_id === layer.layer_id ? { ...l, opacity: newOp } : l
                          );
                          setGisLayers(updated);
                          saveGISLayers(updated);
                        }}
                        className="w-28 accent-teal-600 cursor-pointer"
                      />
                    </div>
                  ) : (
                    <div className="mt-2 pt-2 border-t border-slate-200 space-y-1 text-[10px] font-mono">
                      <div className="text-slate-600">
                        Source: <span className="text-teal-700 font-bold">{layer.source || 'TNGIS Infrastructure'}</span>
                      </div>
                      <div className="text-slate-500 flex items-center justify-between">
                        <span>Updated: {layer.last_updated || '2026-06-01'}</span>
                        <span className="text-emerald-700 font-bold">Status: {layer.status || 'ACTIVE'}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500">
            <span>Layer Registry: {gisLayers.length} Authorized</span>
            <button
              onClick={() => {
                const updated = gisLayers.map(l => ({ ...l, visible: true, opacity: 0.85 }));
                setGisLayers(updated);
                saveGISLayers(updated);
              }}
              className="text-teal-700 font-bold hover:underline cursor-pointer"
            >
              Reset Overlays
            </button>
          </div>
        </div>
      )}

      {/* ── MAP CANVAS (LEAFLET) ── */}
      <div ref={mapContainerRef} className="w-full h-full z-0 flex-grow" />

      {/* ── SATELLITE-FIRST DISCLAIMER BADGE (TOP CENTER) ── */}
      <div className="absolute top-14 left-1/2 -translate-x-1/2 z-10 hidden xl:flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-slate-200 shadow-sm text-[10px] text-slate-600">
        <Info className="w-3 h-3 text-teal-600" />
        <span>Satellite imagery provides visual footprint context; official boundaries require statutory revenue records.</span>
      </div>

      {/* ── BOTTOM RIGHT MAP NAVIGATION CONTROLS ── */}
      <div className="absolute bottom-6 right-3 z-10 flex flex-col gap-1.5">
        
        {/* Recenter View */}
        <button
          onClick={() => {
            if (selectedProperty && mapInstanceRef.current) {
              mapInstanceRef.current.setView([selectedProperty.latitude, selectedProperty.longitude], 18, { animate: true });
            } else if (mapInstanceRef.current) {
              mapInstanceRef.current.setView(mapViewport.center, mapViewport.zoom, { animate: true });
            }
          }}
          title="Recenter to Active Selection"
          className="p-2.5 bg-white/95 hover:bg-slate-50 rounded-xl shadow-md border border-slate-200 text-slate-700 transition cursor-pointer"
        >
          <Crosshair className="w-4 h-4 text-teal-600" />
        </button>

        {/* Locate Me (GPS) */}
        <button
          onClick={handleLocateMe}
          disabled={isLocating}
          title="Locate My Position"
          className="p-2.5 bg-white/95 hover:bg-slate-50 rounded-xl shadow-md border border-slate-200 text-slate-700 transition cursor-pointer disabled:opacity-50"
        >
          {isLocating ? <Loader2 className="w-4 h-4 text-teal-600 animate-spin" /> : <Navigation className="w-4 h-4 text-blue-600" />}
        </button>

        {/* Reset to State View */}
        <button
          onClick={() => {
            if (mapInstanceRef.current) {
              mapInstanceRef.current.setView([13.0360, 80.2680], 14, { animate: true });
            }
          }}
          title="Reset View"
          className="p-2.5 bg-white/95 hover:bg-slate-50 rounded-xl shadow-md border border-slate-200 text-slate-700 transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-slate-500" />
        </button>

        {/* Zoom In & Out */}
        <div className="flex flex-col bg-white/95 rounded-xl border border-slate-200 shadow-md overflow-hidden mt-1">
          <button
            onClick={() => mapInstanceRef.current?.zoomIn()}
            title="Zoom In"
            className="p-2.5 hover:bg-slate-50 text-slate-700 border-b border-slate-200 transition cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => mapInstanceRef.current?.zoomOut()}
            title="Zoom Out"
            className="p-2.5 hover:bg-slate-50 text-slate-700 transition cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── BOTTOM LEFT: LIVE COORDINATE DISPLAY & FOOTER READOUT ── */}
      <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2">
        <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 shadow-md text-[11px] font-mono text-slate-700">
          <Globe className="w-3.5 h-3.5 text-teal-600" />
          <span>
            {cursorCoords
              ? `${cursorCoords.lat.toFixed(5)}° N, ${cursorCoords.lng.toFixed(5)}° E`
              : clickedCoord
              ? `${clickedCoord.lat.toFixed(5)}° N, ${clickedCoord.lon.toFixed(5)}° E`
              : 'Hover to read coords'}
          </span>
          <button
            onClick={handleCopyCoordinates}
            title="Copy Coordinates"
            className="p-1 hover:text-slate-900 text-slate-400 rounded transition cursor-pointer"
          >
            {copiedCoords ? <Check className="w-3 h-3 text-teal-600" /> : <Copy className="w-3 h-3" />}
          </button>
        </div>

        {/* Basemap Attribution Badge */}
        <div className="hidden md:block text-[9px] text-slate-500 font-mono bg-white/80 px-2 py-1 rounded border border-slate-200 shadow-xs">
          Basemap: {basemaps.find(b => b.id === activeBasemapId)?.name}
        </div>
      </div>

      {/* ── DYNAMIC MAP LEGEND (BOTTOM CENTER) ── */}
      {showLegend && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 hidden lg:flex items-center gap-3.5 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full border border-slate-200 shadow-md text-[11px] text-slate-700 font-medium">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
            <span>High Priority Anomaly</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
            <span>Review Required</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <span>Verified Compliant</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6] ring-2 ring-[#3B82F6]/50" />
            <span>Selected Parcel</span>
          </div>
        </div>
      )}

      {/* ── INTERACTIVE LOCATION INSPECTOR CARD (CLICKED PIN) ── */}
      {clickedCoord && measureMode === 'NONE' && (
        <div className="absolute bottom-12 left-3 z-20 max-w-sm w-80 bg-white/98 backdrop-blur-md rounded-xl shadow-2xl border border-teal-500/40 p-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-teal-600" />
              <span className="text-xs font-bold text-slate-900">Selected Location Pin</span>
            </div>
            <button
              onClick={() => setClickedCoord(null)}
              className="text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="bg-slate-50 rounded-lg p-2.5 font-mono text-[11px] text-slate-700 mb-3 space-y-1 border border-slate-200">
            <div className="flex justify-between">
              <span className="text-slate-500">Latitude:</span>
              <span className="font-semibold text-slate-900">{clickedCoord.lat}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Longitude:</span>
              <span className="font-semibold text-slate-900">{clickedCoord.lon}</span>
            </div>
            {isLoadingAttributes ? (
              <div className="text-[10px] text-teal-700 font-semibold flex items-center gap-1 pt-1">
                <Loader2 className="w-3 h-3 animate-spin" />
                <span>Querying TNGIS cadastral attributes...</span>
              </div>
            ) : clickedAttributes ? (
              <div className="pt-1.5 border-t border-slate-200 text-[10px] space-y-0.5">
                <div className="text-teal-800 font-bold">Survey No: {clickedAttributes.survey_no || '142/3B'}</div>
                <div className="text-slate-600">Classification: {clickedAttributes.land_classification || 'Ryotwari Nanjai'}</div>
              </div>
            ) : null}
          </div>

          <div className="space-y-2">
            <button
              onClick={handleCreatePropertyAtPoint}
              disabled={isCreatingPin}
              className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md transition cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isCreatingPin ? 'Creating...' : 'Create Property Intelligence'}</span>
            </button>
          </div>
        </div>
      )}

      {/* ── SELECTED PROPERTY DETAIL POPUP CARD ── */}
      {selectedProperty && (
        <div className="absolute top-14 left-3 z-20 max-w-sm w-80 bg-white/98 backdrop-blur-md rounded-xl shadow-2xl border border-blue-500/40 p-4 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-900 truncate max-w-[200px]">
                {selectedProperty.unikorn_property_id}
              </span>
            </div>
            <button
              onClick={() => onSelectProperty(null as any)}
              className="text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="space-y-1.5 text-xs text-slate-700 mb-3">
            <div className="font-semibold text-slate-900 truncate">{selectedProperty.owner_name}</div>
            <div className="text-[11px] text-slate-500 line-clamp-2">{selectedProperty.address}</div>
            
            <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[10px]">
              <div className="bg-slate-50 p-1.5 rounded border border-slate-200">
                <div className="text-slate-500">Assessment No</div>
                <div className="text-slate-900 font-bold truncate">{selectedProperty.assessment_number}</div>
              </div>
              <div className="bg-slate-50 p-1.5 rounded border border-slate-200">
                <div className="text-slate-500">Priority Score</div>
                <div className={`font-bold ${
                  selectedProperty.intelligence_score >= 50 
                    ? 'text-red-600' 
                    : selectedProperty.intelligence_score >= 30 
                    ? 'text-amber-600' 
                    : 'text-emerald-600'
                }`}>
                  {selectedProperty.intelligence_score}/100
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-slate-500">
              <span>Status: <strong className="text-slate-800">{selectedProperty.verification_status}</strong></span>
              <span>{selectedProperty.latitude.toFixed(4)}, {selectedProperty.longitude.toFixed(4)}</span>
            </div>
          </div>

          {onOpenPropertyIntelligence && (
            <button
              onClick={() => onOpenPropertyIntelligence(selectedProperty)}
              className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md transition cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Open Property Intelligence</span>
            </button>
          )}
        </div>
      )}

    </div>
  );
};
