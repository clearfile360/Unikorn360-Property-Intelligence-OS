import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Property, GISLayerConfig } from '../../types';
import { useProperties } from '../../context/PropertyContext';
import { getGISLayers } from '../../services/tngis/tngisLayers';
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
  Maximize2
} from 'lucide-react';

interface PropertyMapProps {
  properties: Property[];
  selectedProperty: Property | null;
  onSelectProperty: (property: Property) => void;
  onCreateAtCoordinates?: (lat: number, lon: number) => void;
  showBuffersForSelected?: boolean;
  bufferRadiusMeters?: number;
  highlightedFeatures?: Array<{ lat: number; lon: number; name: string; distance: number }>;
  height?: string;
}

export const PropertyMap: React.FC<PropertyMapProps> = ({
  properties,
  selectedProperty,
  onSelectProperty,
  onCreateAtCoordinates,
  showBuffersForSelected = true,
  bufferRadiusMeters = 100,
  highlightedFeatures = [],
  height = 'calc(100vh - 12rem)',
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const bufferLayerRef = useRef<L.LayerGroup | null>(null);
  const boundaryLayerRef = useRef<L.LayerGroup | null>(null);
  const featuresLayerRef = useRef<L.LayerGroup | null>(null);

  const { mapViewport, setMapViewport, createPropertyFromCoordinates } = useProperties();
  const [activeLayers, setActiveLayers] = useState<GISLayerConfig[]>(() => getGISLayers().filter(l => l.enabled));
  const [showLayerPanel, setShowLayerPanel] = useState(false);
  const [clickedCoord, setClickedCoord] = useState<{ lat: number; lon: number } | null>(null);
  const [searchCoordText, setSearchCoordText] = useState('');
  const [isCreatingPin, setIsCreatingPin] = useState(false);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Create Leaflet map instance
      const map = L.map(mapContainerRef.current, {
        center: mapViewport.center,
        zoom: mapViewport.zoom,
        zoomControl: false,
        attributionControl: false,
      });

      // CartoDB Positron clean light basemap for GovTech
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd',
      }).addTo(map);

      // Create Layer groups
      const boundaryGroup = L.layerGroup().addTo(map);
      const bufferGroup = L.layerGroup().addTo(map);
      const featuresGroup = L.layerGroup().addTo(map);
      const markersGroup = L.layerGroup().addTo(map);

      boundaryLayerRef.current = boundaryGroup;
      bufferLayerRef.current = bufferGroup;
      featuresLayerRef.current = featuresGroup;
      markersLayerRef.current = markersGroup;

      // Handle map clicks
      map.on('click', (e: L.LeafletMouseEvent) => {
        const { lat, lng } = e.latlng;
        setClickedCoord({ lat: Number(lat.toFixed(6)), lon: Number(lng.toFixed(6)) });
      });

      mapInstanceRef.current = map;
    }

    return () => {
      // Map cleanup if container removed
    };
  }, []);

  // Update viewport if center or bounds changed externally (e.g. administrative selection)
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;
    if (mapViewport.bounds) {
      const [minLon, minLat, maxLon, maxLat] = mapViewport.bounds;
      map.fitBounds([
        [minLat, minLon],
        [maxLat, maxLon],
      ], { padding: [40, 40], maxZoom: 16 });
    } else {
      map.setView(mapViewport.center, mapViewport.zoom);
    }
  }, [mapViewport]);

  // Render Markers
  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;
    const markersGroup = markersLayerRef.current;
    markersGroup.clearLayers();

    // Render properties (limit to 300 visible around center for ultra responsiveness)
    const visibleProps = properties.slice(0, 300);

    visibleProps.forEach((prop) => {
      const isSelected = selectedProperty?.id === prop.id;
      const isHighRisk = prop.intelligence_score >= 50;
      const isMediumRisk = prop.intelligence_score >= 30 && prop.intelligence_score < 50;
      const isVerified = prop.verification_status === 'VERIFIED';

      const color = isSelected 
        ? '#2563eb' 
        : isHighRisk 
        ? '#dc2626' 
        : isMediumRisk 
        ? '#d97706' 
        : isVerified 
        ? '#059669' 
        : '#475569';

      const size = isSelected ? 28 : 20;

      const customIcon = L.divIcon({
        className: 'custom-property-pin',
        html: `
          <div style="
            background-color: ${color};
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            border: 2px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 10px;
            font-weight: 700;
            cursor: pointer;
            transition: transform 0.15s ease;
            ${isSelected ? 'transform: scale(1.25); box-shadow: 0 0 0 4px rgba(37,99,235,0.35);' : ''}
          ">
            ${isSelected ? '★' : prop.intelligence_score > 0 ? prop.intelligence_score : '•'}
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
        `<div class="text-xs p-1">
          <div class="font-bold">${prop.unikorn_property_id}</div>
          <div class="text-slate-600">${prop.owner_name}</div>
          <div class="text-slate-500">${prop.address}</div>
          <div class="mt-1 font-semibold ${isHighRisk ? 'text-red-600' : 'text-emerald-600'}">Priority Score: ${prop.intelligence_score}/100</div>
        </div>`,
        { direction: 'top', offset: [0, -10] }
      );

      markersGroup.addLayer(marker);
    });
  }, [properties, selectedProperty]);

  // Render Buffers and Selected Property Halo
  useEffect(() => {
    if (!mapInstanceRef.current || !bufferLayerRef.current) return;
    const bufferGroup = bufferLayerRef.current;
    bufferGroup.clearLayers();

    if (selectedProperty && showBuffersForSelected) {
      // Add buffer circle
      const circle = L.circle([selectedProperty.latitude, selectedProperty.longitude], {
        radius: bufferRadiusMeters,
        color: '#2563eb',
        fillColor: '#3b82f6',
        fillOpacity: 0.12,
        weight: 1.5,
        dashArray: '4, 4',
      });

      circle.bindTooltip(`TNGIS Buffer Radius: ${bufferRadiusMeters}m`, { permanent: false, direction: 'center' });
      bufferGroup.addLayer(circle);

      // Add center pulse
      const centerPin = L.circleMarker([selectedProperty.latitude, selectedProperty.longitude], {
        radius: 6,
        color: '#ffffff',
        fillColor: '#2563eb',
        fillOpacity: 1,
        weight: 2,
      });
      bufferGroup.addLayer(centerPin);
    }
  }, [selectedProperty, showBuffersForSelected, bufferRadiusMeters]);

  // Render Highlighted Nearby / Nearest Features
  useEffect(() => {
    if (!mapInstanceRef.current || !featuresLayerRef.current) return;
    const featGroup = featuresLayerRef.current;
    featGroup.clearLayers();

    if (highlightedFeatures.length > 0 && selectedProperty) {
      highlightedFeatures.forEach((feat, idx) => {
        const featMarker = L.circleMarker([feat.lat, feat.lon], {
          radius: 8,
          color: '#7c3aed',
          fillColor: '#8b5cf6',
          fillOpacity: 0.8,
          weight: 2,
        });

        featMarker.bindTooltip(
          `<div class="text-xs font-medium">
            <span class="font-bold text-purple-700">#${idx + 1} ${feat.name}</span>
            <div>Distance: ${feat.distance}m</div>
          </div>`,
          { permanent: true, direction: 'right', offset: [10, 0] }
        );

        featGroup.addLayer(featMarker);

        // Draw distance line from selected property
        const line = L.polyline([
          [selectedProperty.latitude, selectedProperty.longitude],
          [feat.lat, feat.lon],
        ], {
          color: '#8b5cf6',
          weight: 1.5,
          dashArray: '3, 6',
        });
        featGroup.addLayer(line);
      });
    }
  }, [highlightedFeatures, selectedProperty]);

  // Handle manual coordinate search
  const handleCoordinateSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCoordText.trim() || !mapInstanceRef.current) return;
    const parts = searchCoordText.split(',').map(s => parseFloat(s.trim()));
    if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
      const [lat, lon] = parts;
      mapInstanceRef.current.setView([lat, lon], 17);
      setClickedCoord({ lat, lon });
    }
  };

  const handleCreatePropertyAtPoint = async () => {
    if (!clickedCoord) return;
    setIsCreatingPin(true);
    try {
      if (onCreateAtCoordinates) {
        onCreateAtCoordinates(clickedCoord.lat, clickedCoord.lon);
      } else {
        await createPropertyFromCoordinates(clickedCoord.lat, clickedCoord.lon);
      }
      setClickedCoord(null);
    } finally {
      setIsCreatingPin(false);
    }
  };

  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900" style={{ height }}>
      {/* Map Element */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Top Map Controls Bar */}
      <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Search & Coordinate Finder */}
        <form onSubmit={handleCoordinateSearch} className="pointer-events-auto flex items-center bg-white/95 backdrop-blur-md rounded-lg shadow-md border border-slate-200/80 px-2.5 py-1.5 w-72 max-w-full">
          <Search className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search lat, lon (e.g. 13.036, 80.268)"
            value={searchCoordText}
            onChange={(e) => setSearchCoordText(e.target.value)}
            className="w-full text-xs text-slate-800 focus:outline-none bg-transparent"
          />
        </form>

        {/* Action Pills */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Layer Selector Button */}
          <button
            onClick={() => setShowLayerPanel(!showLayerPanel)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-md transition ${
              showLayerPanel 
                ? 'bg-slate-900 text-white' 
                : 'bg-white/95 text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>GIS Layers ({activeLayers.length})</span>
          </button>

          {/* Recenter / Fit View */}
          <button
            onClick={() => {
              if (selectedProperty && mapInstanceRef.current) {
                mapInstanceRef.current.setView([selectedProperty.latitude, selectedProperty.longitude], 17);
              } else if (mapInstanceRef.current) {
                mapInstanceRef.current.setView(mapViewport.center, mapViewport.zoom);
              }
            }}
            title="Recenter Map"
            className="p-2 bg-white/95 hover:bg-slate-50 rounded-lg shadow-md border border-slate-200 text-slate-700 transition"
          >
            <Crosshair className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Map Zoom Controls (Bottom Right) */}
      <div className="absolute bottom-6 right-4 z-10 flex flex-col gap-1.5">
        <button
          onClick={() => mapInstanceRef.current?.zoomIn()}
          className="p-2 bg-white/95 hover:bg-slate-50 rounded-lg shadow-md border border-slate-200 text-slate-700 transition"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => mapInstanceRef.current?.zoomOut()}
          className="p-2 bg-white/95 hover:bg-slate-50 rounded-lg shadow-md border border-slate-200 text-slate-700 transition"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
      </div>

      {/* GIS Layer Toggle Modal */}
      {showLayerPanel && (
        <div className="absolute top-16 right-4 z-20 w-72 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-slate-200 p-4 transition">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">TNGIS Spatial Layers</h4>
            <span className="text-[10px] text-slate-500 font-mono">Generic API</span>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {getGISLayers().map((layer) => {
              const isChecked = activeLayers.some(l => l.layer_id === layer.layer_id);
              return (
                <label key={layer.layer_id} className="flex items-start gap-2.5 p-1.5 rounded-lg hover:bg-slate-50 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setActiveLayers([...activeLayers, layer]);
                      } else {
                        setActiveLayers(activeLayers.filter(l => l.layer_id !== layer.layer_id));
                      }
                    }}
                    className="mt-0.5 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <div className="font-semibold text-slate-800">{layer.layer_name}</div>
                    <div className="text-[10px] text-slate-500 leading-tight">{layer.description}</div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Interactive Location Inspector Pin Dropped Card (Bottom Left) */}
      {clickedCoord && (
        <div className="absolute bottom-6 left-4 z-20 max-w-sm bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-blue-200 p-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center justify-between pb-1 mb-2 border-b border-slate-100">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold text-slate-900">Selected Location Pin</span>
            </div>
            <button
              onClick={() => setClickedCoord(null)}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              ✕
            </button>
          </div>

          <div className="bg-slate-50 rounded-lg p-2 font-mono text-[11px] text-slate-700 mb-3 space-y-0.5">
            <div>Latitude: <span className="font-semibold text-slate-900">{clickedCoord.lat}</span></div>
            <div>Longitude: <span className="font-semibold text-slate-900">{clickedCoord.lon}</span></div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCreatePropertyAtPoint}
              disabled={isCreatingPin}
              className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isCreatingPin ? 'Generating...' : 'Create Property Intelligence'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Map Legend (Bottom Center) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 hidden md:flex items-center gap-3 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow border border-slate-200/80 text-[11px] text-slate-600 font-medium">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
          <span>High Priority Anomaly</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span>Review Required</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
          <span>Verified Compliant</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600 ring-2 ring-blue-300" />
          <span>Active Selection</span>
        </div>
      </div>
    </div>
  );
};
