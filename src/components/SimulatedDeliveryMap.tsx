import React, { useMemo, useState } from 'react';
import { LocateFixed, Minus, Plus } from 'lucide-react';
import {
  buildSimulatedRoute,
  interpolateRoutePoint,
  RoutePoint,
} from '../shared/tracking';

export function SimulatedDeliveryMap({
  restaurantName,
  restaurantCoords,
  customerCoords,
  customerLabel,
  progress,
  partnerName,
}: {
  restaurantName: string;
  restaurantCoords: RoutePoint;
  customerCoords: RoutePoint;
  customerLabel: string;
  progress: number;
  partnerName: string;
}) {
  const [zoom, setZoom] = useState(1);

  const route = useMemo(
    () => buildSimulatedRoute(restaurantCoords, customerCoords),
    [restaurantCoords, customerCoords]
  );

  const partnerPos = useMemo(
    () => interpolateRoutePoint(route, progress),
    [route, progress]
  );

  const routePathD = useMemo(() => {
    if (route.length === 0) return '';
    return route
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
      .join(' ');
  }, [route]);

  return (
    <div className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-sm">
      <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-sm text-stone-900">
            Simulated City Map
          </h3>
          <p className="text-xs text-stone-500">
            Fictional telemetry · No real delivery partner is moving
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out map"
            className="w-8 h-8 rounded-lg border border-stone-200 hover:bg-stone-50 inline-flex items-center justify-center text-stone-700 cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset map zoom"
            className="w-8 h-8 rounded-lg border border-stone-200 hover:bg-stone-50 inline-flex items-center justify-center text-stone-700 cursor-pointer"
          >
            <LocateFixed className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in map"
            className="w-8 h-8 rounded-lg border border-stone-200 hover:bg-stone-50 inline-flex items-center justify-center text-stone-700 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative h-80 sm:h-96 bg-[#F2EDE4] overflow-hidden select-none">
        <svg
          viewBox="0 0 600 400"
          className="w-full h-full transition-transform duration-300"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
          role="img"
          aria-label="Simulated delivery route map"
        >
          {/* Neighborhood base blocks */}
          <rect x="0" y="0" width="600" height="400" fill="#F2EDE4" />

          {/* Parks */}
          <rect x="40" y="30" width="120" height="80" rx="14" fill="#DCEBD4" />
          <text x="100" y="74" textAnchor="middle" fill="#4D7C4D" fontSize="10" fontWeight="600">
            Illusion Park
          </text>

          <rect x="330" y="290" width="110" height="75" rx="14" fill="#DCEBD4" />
          <text x="385" y="330" textAnchor="middle" fill="#4D7C4D" fontSize="10" fontWeight="600">
            Daydream Gardens
          </text>

          {/* River */}
          <path
            d="M 0 360 Q 180 310 320 350 T 600 320 L 600 400 L 0 400 Z"
            fill="#CFE4F5"
            opacity="0.7"
          />

          {/* Major City Roads */}
          <g stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" fill="none">
            <line x1="0" y1="120" x2="600" y2="120" />
            <line x1="0" y1="220" x2="600" y2="220" />
            <line x1="0" y1="300" x2="600" y2="300" />
            <line x1="140" y1="0" x2="140" y2="400" />
            <line x1="280" y1="0" x2="280" y2="400" />
            <line x1="440" y1="0" x2="440" y2="400" />
          </g>

          {/* Secondary Streets */}
          <g stroke="#FAF7F2" strokeWidth="4" fill="none">
            <line x1="0" y1="65" x2="600" y2="65" />
            <line x1="0" y1="170" x2="600" y2="170" />
            <line x1="0" y1="260" x2="600" y2="260" />
            <line x1="210" y1="0" x2="210" y2="400" />
            <line x1="360" y1="0" x2="360" y2="400" />
            <line x1="520" y1="0" x2="520" y2="400" />
          </g>

          {/* Roundabout (Mysterious Shortcut Zone) */}
          <circle cx="345" cy="195" r="22" fill="#E6DFD3" stroke="#FFFFFF" strokeWidth="8" />
          <text x="345" y="164" textAnchor="middle" fill="#8C7B6E" fontSize="9" fontWeight="600">
            Quantum Roundabout
          </text>

          {/* Road Labels */}
          <text x="210" y="114" fill="#9A8D82" fontSize="9" fontWeight="600">
            100 FEET IMAGINARY RD
          </text>
          <text x="370" y="214" fill="#9A8D82" fontSize="9" fontWeight="600">
            DOPAMINE BLVD
          </text>

          {/* Planned Route Polyline */}
          <path
            d={routePathD}
            fill="none"
            stroke="#FF4B1F"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.14"
          />
          <path
            d={routePathD}
            fill="none"
            stroke="#FF4B1F"
            strokeWidth="3.5"
            strokeDasharray="7 6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
          />

          {/* Restaurant Pin */}
          <g transform={`translate(${restaurantCoords.x}, ${restaurantCoords.y})`}>
            <circle r="16" fill="#181411" opacity="0.15" />
            <circle r="11" fill="#181411" stroke="#FFFFFF" strokeWidth="2.5" />
            <text y="3.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
              R
            </text>
            <rect x="-54" y="-34" width="108" height="20" rx="6" fill="#181411" />
            <text y="-20" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600">
              {restaurantName.slice(0, 18)}
            </text>
          </g>

          {/* Customer Pin */}
          <g transform={`translate(${customerCoords.x}, ${customerCoords.y})`}>
            <circle r="16" fill="#15803D" opacity="0.18" />
            <circle r="11" fill="#15803D" stroke="#FFFFFF" strokeWidth="2.5" />
            <text y="3.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
              H
            </text>
            <rect x="-46" y="16" width="92" height="20" rx="6" fill="#15803D" />
            <text y="29.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600">
              {customerLabel.slice(0, 15)}
            </text>
          </g>

          {/* Moving Delivery Partner Marker */}
          <g transform={`translate(${partnerPos.x}, ${partnerPos.y})`}>
            <circle r="18" fill="#FF4B1F" opacity="0.22" />
            <circle r="12" fill="#FF4B1F" stroke="#FFFFFF" strokeWidth="2.5" />
            {/* Scooter / Courier icon inside marker */}
            <circle cx="-3" cy="3" r="2.2" fill="#FFFFFF" />
            <circle cx="4" cy="3" r="2.2" fill="#FFFFFF" />
            <path d="M-4 1 L1 1 L3 -3 L5 -3" stroke="#FFFFFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </g>
        </svg>

        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur px-3 py-1.5 rounded-lg border border-stone-200 shadow-sm text-xs text-stone-700">
          Courier: <span className="font-semibold text-stone-900">{partnerName}</span>
        </div>
      </div>
    </div>
  );
}
