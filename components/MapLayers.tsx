
import React from 'react';
import { Polygon, CircleMarker, Polyline, Popup, Tooltip, useMap } from 'react-leaflet';
import { 
  BOUNDARY, 
  NATIVE_ZONES, 
  INVASIVE_ZONES, 
  WILDLIFE_POINTS, 
  NATIVE_TREES, 
  INVASIVE_TREES, 
  COMMUNITY_POLYGONS,
  GRAZING_ZONES,
  ELEPHANT_PATHS
} from '../services/mockData';
import { PointFeature } from '../types';

interface MapLayersProps {
  onPhotoClick: (feature: PointFeature) => void;
  isHistorical: boolean;
  mode: 'standard' | 'satellite';
}

export const MapLayers: React.FC<MapLayersProps> = ({ onPhotoClick, isHistorical, mode }) => {
  const map = useMap();

  React.useEffect(() => {
    if (isHistorical) {
      map.getContainer().style.filter = 'sepia(0.6) brightness(0.8) contrast(1.2)';
    } else {
      map.getContainer().style.filter = 'none';
    }
  }, [isHistorical, map]);

  const isDark = mode === 'satellite';

  return (
    <>
      {/* Boundary */}
      <Polygon
        positions={BOUNDARY.coordinates}
        pathOptions={{ 
          color: isDark ? '#ffffff' : '#000000', 
          weight: isDark ? 4 : 2, 
          fill: false, 
          dashArray: isDark ? '' : '8, 8',
          opacity: isDark ? 0.6 : 1
        }}
      />

      {/* Elephant Paths (Dashed Dark Blue) */}
      {ELEPHANT_PATHS.map(path => (
        <Polyline
          key={path.id}
          positions={path.coordinates}
          pathOptions={{
            color: '#1e3a8a', 
            weight: 8,
            dashArray: '12, 12',
            opacity: 0.9,
            lineCap: 'round',
            lineJoin: 'round'
          }}
        >
          {/* Permanent Label for Karthick */}
          <Tooltip 
            permanent 
            direction="center" 
            className="custom-path-tooltip"
          >
            <span className="font-black tracking-widest text-[10px] text-white bg-blue-900 px-2 py-0.5 rounded shadow-lg border border-white/20">
              KARTHICK
            </span>
          </Tooltip>
          
          <Popup>
            <div className="p-1">
              <p className="font-black text-[11px] text-blue-900 uppercase">{path.label}</p>
              <p className="text-[10px] text-slate-500">Critical migration corridor monitoring active by Karthick.</p>
            </div>
          </Popup>
        </Polyline>
      ))}

      {/* Scattered Green Dots (Native) */}
      {NATIVE_TREES.map(p => (
        <CircleMarker
          key={p.id}
          center={[p.lat, p.lng]}
          radius={isDark ? 5 : 4}
          pathOptions={{ 
            color: '#ffffff',
            fillColor: '#10b981', 
            fillOpacity: 1,
            weight: 1
          }}
        >
          <Popup>{p.label}</Popup>
        </CircleMarker>
      ))}

      {/* Scattered Red Dots (Invasive) */}
      {INVASIVE_TREES.map(p => (
        <CircleMarker
          key={p.id}
          center={[p.lat, p.lng]}
          radius={isDark ? 5 : 4}
          pathOptions={{ 
            color: '#ffffff',
            fillColor: '#f43f5e', 
            fillOpacity: 1,
            weight: 1
          }}
        >
          <Popup>{p.label}</Popup>
        </CircleMarker>
      ))}

      {/* Native Zones (Organic Blobs) */}
      {NATIVE_ZONES.map(z => (
        <Polygon
          key={z.id}
          positions={z.coordinates}
          pathOptions={{ 
            color: '#10b981', 
            weight: 3, 
            fillOpacity: isDark ? 0.45 : 0.35,
            fillColor: '#10b981',
            lineJoin: 'round'
          }}
        >
          <Popup>{z.label}</Popup>
        </Polygon>
      ))}

      {/* Invasive Zones (Organic Splatter Blobs with Overlap) */}
      {INVASIVE_ZONES.map(z => (
        <Polygon
          key={z.id}
          positions={z.coordinates}
          pathOptions={{ 
            color: '#f43f5e', 
            weight: 3, 
            fillOpacity: 0.6,
            fillColor: '#f43f5e',
            lineJoin: 'round'
          }}
        >
          <Popup>
            <div className="w-56 overflow-hidden rounded-lg">
              {z.image && (
                <img 
                  src={z.image} 
                  alt={z.label} 
                  className="w-full h-32 object-cover rounded-t-lg mb-2"
                />
              )}
              <div className="p-2 pt-0">
                <p className="font-black text-xs text-rose-600 uppercase mb-1">{z.label}</p>
                <p className="text-[10px] text-slate-500 leading-tight">High-density invasive cluster detected. Its irregular spread is displacing native Shola growth.</p>
              </div>
            </div>
          </Popup>
        </Polygon>
      ))}

      {/* Muthulakshmi’s Grazing Lands (Purple Blobs - Field-like) */}
      {GRAZING_ZONES.map(z => (
        <Polygon
          key={z.id}
          positions={z.coordinates}
          pathOptions={{ 
            color: '#a855f7', 
            weight: 2.5, 
            fillOpacity: 0.25,
            fillColor: '#a855f7',
            lineJoin: 'round',
            dashArray: '5, 5'
          }}
        >
          <Popup>{z.label}</Popup>
        </Polygon>
      ))}

      {/* Wildlife Points */}
      {WILDLIFE_POINTS.map(p => (
        <CircleMarker
          key={p.id}
          center={[p.lat, p.lng]}
          radius={isDark ? 9 : 8}
          pathOptions={{ 
            color: '#ffffff', 
            fillColor: '#f59e0b', 
            fillOpacity: 1, 
            weight: 2.5 
          }}
        >
          <Popup>{p.label}</Popup>
        </CircleMarker>
      ))}

      {/* Other Community Zones */}
      {COMMUNITY_POLYGONS.filter(z => !z.id.includes('blob') && !z.id.includes('field') && !z.id.startsWith('gz-')).map(z => (
        <Polygon
          key={z.id}
          positions={z.coordinates}
          pathOptions={{ 
            color: '#6366f1', 
            weight: 2, 
            fillOpacity: 0.15,
            lineJoin: 'round'
          }}
        >
          <Popup>{z.label}</Popup>
        </Polygon>
      ))}
      <style>{`
        .custom-path-tooltip {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
        }
        .custom-path-tooltip::before {
          display: none !important;
        }
        /* Make polygon edges feel smoother */
        .leaflet-interactive {
          transition: fill-opacity 0.2s, stroke-width 0.2s;
        }
      `}</style>
    </>
  );
};
