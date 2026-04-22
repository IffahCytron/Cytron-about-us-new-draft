import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/**
 * GlobalMap Component
 * 
 * Features:
 * - Leaflet.js map with OpenStreetMap tiles
 * - Custom animated markers with pulsing effect
 * - Clean, minimal UI (no default controls)
 * - Responsive design with premium styling
 * - Click popups with location details
 */

interface Location {
  name: string;
  lat: number;
  lng: number;
}

const locations: Location[] = [
  { name: "Malaysia", lat: 5.314996948849633, lng: 100.47581309634002 },
  { name: "Vietnam", lat: 16.10103789171206, lng: 108.21645820763425 },
  { name: "Thailand", lat: 13.576093626274451, lng: 100.6305589252247 },
];

export default function GlobalMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize map
    map.current = L.map(mapContainer.current, {
      center: [10, 104],
      zoom: 4,
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: true,
      touchZoom: true,
    });

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map.current);

    // Create custom animated markers
    locations.forEach((location) => {
      // Create custom marker HTML
      const markerHTML = document.createElement("div");
      markerHTML.className = "custom-marker";
      markerHTML.innerHTML = `
        <div class="marker-pulse"></div>
        <div class="marker-dot"></div>
      `;

      // Create custom icon
      const customIcon = L.divIcon({
        html: markerHTML.outerHTML,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        popupAnchor: [0, -20],
        className: "custom-marker-icon",
      });

      // Add marker to map
      const marker = L.marker([location.lat, location.lng], {
        icon: customIcon,
      }).addTo(map.current!);

      // Add popup on click
      const popupContent = `
        <div class="map-popup">
          <p class="popup-title">${location.name}</p>
          <p class="popup-coords">${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}</p>
        </div>
      `;

      marker.bindPopup(popupContent, {
        className: "custom-popup",
        closeButton: false,
        offset: L.point(0, -10),
      });

      // Open popup on click
      marker.on("click", function (this: L.Marker) {
        this.openPopup();
      });
    });

    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, []);

  return (
    <div className="w-full">
      <style>{`
        /* Custom marker styles */
        .custom-marker-icon {
          background: none !important;
          border: none !important;
        }

        .custom-marker {
          position: relative;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .marker-pulse {
          position: absolute;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(59, 130, 246, 0.3);
          animation: pulse 2s infinite;
        }

        .marker-pulse::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 2px solid rgba(59, 130, 246, 0.6);
          animation: pulse-ring 2s infinite;
        }

        .marker-dot {
          position: relative;
          z-index: 10;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #3B82F6;
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.2);
          animation: glow 2s infinite;
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        @keyframes pulse-ring {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.2), 0 0 8px rgba(59, 130, 246, 0.4);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(59, 130, 246, 0.1), 0 0 12px rgba(59, 130, 246, 0.6);
          }
        }

        /* Leaflet overrides */
        .leaflet-container {
          background: #F8FBFF;
          border-radius: 0.75rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .leaflet-control-zoom {
          display: none !important;
        }

        .leaflet-control-attribution {
          background: rgba(255, 255, 255, 0.8) !important;
          font-size: 11px !important;
          padding: 4px 8px !important;
          border-radius: 4px !important;
        }

        /* Custom popup styles */
        .custom-popup .leaflet-popup-content-wrapper {
          background: white;
          border-radius: 8px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
          border: 1px solid rgba(59, 130, 246, 0.1);
          padding: 12px 16px;
        }

        .custom-popup .leaflet-popup-tip {
          background: white;
          border: 1px solid rgba(59, 130, 246, 0.1);
        }

        .map-popup {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .popup-title {
          margin: 0;
          font-weight: 600;
          color: #1F2937;
          font-size: 14px;
        }

        .popup-coords {
          margin: 4px 0 0 0;
          font-size: 12px;
          color: #6B7280;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .custom-marker {
            width: 32px;
            height: 32px;
          }

          .marker-pulse {
            width: 32px;
            height: 32px;
          }

          .marker-dot {
            width: 10px;
            height: 10px;
          }
        }
      `}</style>

      <div
        ref={mapContainer}
        className="w-full h-80 md:h-96 rounded-lg overflow-hidden"
        style={{ minHeight: "400px" }}
      />
    </div>
  );
}
