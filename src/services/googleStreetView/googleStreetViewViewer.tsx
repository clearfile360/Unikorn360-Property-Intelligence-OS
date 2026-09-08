/**
 * Google Street View Viewer Component
 * 
 * Renders an interactive Google Maps Dynamic Street View Panorama
 * centered on the nearest verified panorama location.
 * 
 * Complies with Google Maps Platform ToS & Attribution.
 * Solution ID: gmp_mcp_codeassist_v1_aistudio
 */

import React, { useEffect, useRef, useState } from 'react';
import { 
  Eye, 
  Compass, 
  MapPin, 
  Calendar, 
  RotateCw, 
  AlertCircle, 
  Loader2, 
  ExternalLink,
  ShieldCheck,
  Maximize2,
  Minimize2,
  X
} from 'lucide-react';
import { loadGoogleMapsStreetView, getStreetViewConfig } from './googleStreetViewConfig';
import { StreetViewMetadataResult } from './googleStreetViewMetadata';

interface GoogleStreetViewViewerProps {
  latitude: number;
  longitude: number;
  metadata?: StreetViewMetadataResult | null;
  propertyTitle?: string;
  onClose?: () => void;
  height?: string;
  autoLoad?: boolean;
}

export const GoogleStreetViewViewer: React.FC<GoogleStreetViewViewerProps> = ({
  latitude,
  longitude,
  metadata,
  propertyTitle,
  onClose,
  height = '500px',
  autoLoad = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const panoramaRef = useRef<any>(null);
  
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [heading, setHeading] = useState<number>(0);
  const [pitch, setPitch] = useState<number>(0);
  const [zoom, setZoom] = useState<number>(1);
  const [activePanoId, setActivePanoId] = useState<string | null>(metadata?.pano_id || null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    async function initPanorama() {
      if (!containerRef.current) return;
      setIsLoading(true);
      setError(null);

      try {
        const config = await getStreetViewConfig();
        if (!config.isConfigured || !config.apiKey) {
          throw new Error('GOOGLE_MAPS_API_KEY is not configured. Please supply a valid Google Maps Platform API key in environment variables to load interactive dynamic Street View panoramas.');
        }

        const google = await loadGoogleMapsStreetView(config.apiKey);
        if (!isMounted || !containerRef.current) return;

        // Position: use verified panorama location if available, otherwise target property coordinates
        const targetLat = metadata?.location?.lat ?? latitude;
        const targetLng = metadata?.location?.lng ?? longitude;
        const position = { lat: targetLat, lng: targetLng };

        const options: google.maps.StreetViewPanoramaOptions = {
          position,
          pov: {
            heading: 0,
            pitch: 0,
          },
          zoom: 1,
          addressControl: true,
          addressControlOptions: {
            position: google.maps.ControlPosition.TOP_LEFT,
          },
          linksControl: true,
          panControl: true,
          enableCloseButton: false,
          fullscreenControl: false,
          motionTracking: false,
          motionTrackingControl: false,
        };

        if (metadata?.pano_id) {
          options.pano = metadata.pano_id;
        }

        const pano = new google.maps.StreetViewPanorama(containerRef.current, options);
        panoramaRef.current = pano;

        // Listen to POV and Pano changes
        pano.addListener('pov_changed', () => {
          if (!isMounted) return;
          const currentPov = pano.getPov();
          setHeading(Math.round(currentPov.heading));
          setPitch(Math.round(currentPov.pitch));
        });

        pano.addListener('zoom_changed', () => {
          if (!isMounted) return;
          setZoom(pano.getZoom());
        });

        pano.addListener('pano_changed', () => {
          if (!isMounted) return;
          setActivePanoId(pano.getPano());
        });

        pano.addListener('status_changed', () => {
          if (!isMounted) return;
          const status = pano.getStatus();
          if (status !== google.maps.StreetViewStatus.OK) {
            setError(`Street View status: ${status}. No panorama available at this location.`);
          }
        });

        setIsLoading(false);
      } catch (err: any) {
        if (isMounted) {
          console.error('Error initializing Street View panorama:', err);
          setError(err?.message || 'Failed to initialize Google Street View viewer.');
          setIsLoading(false);
        }
      }
    }

    initPanorama();

    return () => {
      isMounted = false;
      if (panoramaRef.current) {
        panoramaRef.current.setVisible(false);
        panoramaRef.current = null;
      }
    };
  }, [latitude, longitude, metadata?.pano_id]);

  const handleResetPOV = () => {
    if (panoramaRef.current) {
      panoramaRef.current.setPov({ heading: 0, pitch: 0 });
      panoramaRef.current.setZoom(1);
    }
  };

  const handleRotate = (angle: number) => {
    if (panoramaRef.current) {
      const cur = panoramaRef.current.getPov();
      panoramaRef.current.setPov({
        heading: (cur.heading + angle + 360) % 360,
        pitch: cur.pitch,
      });
    }
  };

  return (
    <div 
      className={`relative bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-all shadow-lg ${
        isFullscreen ? 'fixed inset-4 z-50 shadow-2xl border-teal-500 ring-2 ring-teal-500/20' : ''
      }`}
      style={{ height: isFullscreen ? 'calc(100vh - 2rem)' : height }}
    >
      {/* Top Street View Control Bar */}
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-900">Google Street View</span>
          </div>

          {metadata?.date && (
            <div className="flex items-center gap-1 text-[11px] text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-xs">
              <Calendar className="w-3 h-3 text-teal-600" />
              <span>Imagery Date: {metadata.date}</span>
            </div>
          )}

          {metadata?.distance_meters !== undefined && (
            <div className="hidden sm:flex items-center gap-1 text-[11px] text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-xs">
              <MapPin className="w-3 h-3 text-blue-600" />
              <span>Pano Offset: ~{metadata.distance_meters}m</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* POV Indicators & Quick Controls */}
          <div className="hidden md:flex items-center gap-1.5 bg-white px-2.5 py-1 rounded text-[11px] font-mono text-slate-800 border border-slate-200 shadow-xs">
            <Compass className="w-3 h-3 text-teal-600" />
            <span>{heading}°</span>
            <span className="text-slate-300">|</span>
            <span>Pitch: {pitch}°</span>
          </div>

          <button
            onClick={() => handleRotate(-45)}
            title="Rotate Left 45°"
            className="p-1.5 rounded bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 text-xs transition cursor-pointer shadow-xs"
          >
            ↺ 45°
          </button>

          <button
            onClick={() => handleRotate(45)}
            title="Rotate Right 45°"
            className="p-1.5 rounded bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 text-xs transition cursor-pointer shadow-xs"
          >
            ↻ 45°
          </button>

          <button
            onClick={handleResetPOV}
            title="Reset Camera View"
            className="p-1.5 rounded bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 text-xs transition cursor-pointer shadow-xs"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            title={isFullscreen ? 'Exit Fullscreen' : 'Expand Fullscreen'}
            className="p-1.5 rounded bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 text-xs transition cursor-pointer shadow-xs"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded bg-white hover:bg-red-50 text-slate-500 hover:text-red-600 border border-slate-200 text-xs transition cursor-pointer shadow-xs"
              title="Close Street View"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Street View Canvas Container */}
      <div className="relative flex-1 w-full h-full min-h-[300px] bg-black">
        <div ref={containerRef} className="w-full h-full" id="google-street-view-canvas" />

        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3 text-slate-900 z-20">
            <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
            <div className="text-xs font-bold">Loading Street View Panorama...</div>
            <div className="text-[11px] text-slate-600 font-mono">Position: {latitude}, {longitude}</div>
          </div>
        )}

        {/* Error / Key Missing Overlay */}
        {error && !isLoading && (
          <div className="absolute inset-0 bg-slate-50 p-6 flex flex-col items-center justify-center text-center gap-3 z-20">
            <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-sm">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Street View Unavailable</h4>
            <p className="text-xs text-slate-600 max-w-md leading-relaxed">
              {error}
            </p>
            <div className="p-3 bg-white rounded-lg border border-slate-200 text-[11px] text-slate-600 max-w-md font-mono text-left shadow-xs">
              <div>• Coordinate: {latitude}, {longitude}</div>
              <div>• Solution Attribution: gmp_mcp_codeassist_v1_aistudio</div>
              <div>• Status: Optional Module</div>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="mt-2 px-4 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-md transition cursor-pointer"
              >
                Return to Satellite Basemap
              </button>
            )}
          </div>
        )}
      </div>

      {/* Footer Attribution Bar */}
      <div className="bg-slate-50 border-t border-slate-200 px-4 py-1.5 flex items-center justify-between text-[10px] text-slate-500 z-10">
        <div className="flex items-center gap-2">
          <span>{metadata?.copyright || '© Google'}</span>
          <span>•</span>
          <span>Google Maps Platform Street View</span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${latitude},${longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-slate-900 text-teal-700 font-semibold transition"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
