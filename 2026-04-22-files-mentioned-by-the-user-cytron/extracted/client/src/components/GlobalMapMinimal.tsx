import { motion } from "framer-motion";

/**
 * GlobalMapMinimal Component
 * 
 * Premium minimalist world map using only HTML, CSS, and SVG
 * No external map libraries - pure design elegance
 * 
 * Features:
 * - Simplified, abstract world map in SVG
 * - Animated glowing location indicators
 * - Premium B2B tech company aesthetic
 * - Soft blue and white color theme
 */

export default function GlobalMapMinimal() {
  // Location data: Vietnam, Thailand, Malaysia
  const locations = [
    { name: "Vietnam", x: 72, y: 38, delay: 0 },
    { name: "Thailand", x: 65, y: 42, delay: 0.2 },
    { name: "Malaysia", x: 62, y: 50, delay: 0.4 },
  ];

  return (
    <div className="w-full">
      <style>{`
        /* Global Map Minimal Styles */
        .global-map-container {
          background: linear-gradient(135deg, #F8FBFF 0%, #F0F9FF 100%);
          border-radius: 1rem;
          padding: 3rem 2rem;
          box-shadow: 0 4px 20px rgba(59, 130, 246, 0.08);
          border: 1px solid rgba(59, 130, 246, 0.05);
        }

        .map-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .map-eyebrow {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: #3B82F6;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
        }

        .map-title {
          font-size: 2rem;
          font-weight: 700;
          color: #1F2937;
          margin-bottom: 1rem;
          font-family: 'Nulshock', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .map-description {
          font-size: 1rem;
          color: #6B7280;
          max-width: 600px;
          margin: 0 auto 2rem;
          line-height: 1.6;
        }

        /* SVG Map Styles */
        .world-map-svg {
          width: 100%;
          max-width: 800px;
          height: auto;
          margin: 0 auto;
          display: block;
        }

        .map-background {
          fill: #F3F4F6;
        }

        .map-land {
          fill: #E5E7EB;
          stroke: #D1D5DB;
          stroke-width: 0.5;
          opacity: 0.6;
        }

        .map-ocean {
          fill: #F0F9FF;
        }

        /* Location Indicator Styles */
        .location-indicator {
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .location-dot {
          fill: #3B82F6;
          filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.4));
        }

        .location-pulse {
          fill: none;
          stroke: #3B82F6;
          stroke-width: 1;
          opacity: 0.4;
          animation: pulse-ring 2s infinite;
        }

        .location-label {
          font-size: 11px;
          font-weight: 600;
          fill: #1F2937;
          text-anchor: middle;
          pointer-events: none;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        /* Animations */
        @keyframes pulse-ring {
          0% {
            r: 3;
            opacity: 0.6;
          }
          100% {
            r: 8;
            opacity: 0;
          }
        }

        @keyframes glow-pulse {
          0%, 100% {
            filter: drop-shadow(0 0 4px rgba(59, 130, 246, 0.4));
          }
          50% {
            filter: drop-shadow(0 0 12px rgba(59, 130, 246, 0.8));
          }
        }

        .location-dot {
          animation: glow-pulse 2s infinite;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .global-map-container {
            padding: 2rem 1.5rem;
          }

          .map-title {
            font-size: 1.5rem;
          }

          .map-description {
            font-size: 0.95rem;
          }
        }
      `}</style>

      <div className="global-map-container">
        {/* Header */}
        <motion.div
          className="map-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        >
          <p className="map-eyebrow">Global Presence</p>
          <h2 className="map-title">Our Presence Across the Region</h2>
          <p className="map-description">
            We have expanded our operations across Southeast Asia, with offices in Vietnam, Thailand, and Malaysia, serving innovative companies and driving technological advancement across the region.
          </p>
        </motion.div>

        {/* Minimalist World Map */}
        <motion.svg
          className="world-map-svg"
          viewBox="0 0 100 60"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        >
          {/* Ocean background */}
          <rect className="map-ocean" width="100" height="60" />

          {/* Simplified continents - very abstract and minimal */}
          
          {/* North America */}
          <path
            className="map-land"
            d="M 8 10 L 15 8 L 18 12 L 16 18 L 10 16 Z"
          />

          {/* South America */}
          <path
            className="map-land"
            d="M 12 22 L 16 20 L 17 28 L 14 32 Z"
          />

          {/* Europe */}
          <path
            className="map-land"
            d="M 35 8 L 42 6 L 44 12 L 40 14 Z"
          />

          {/* Africa */}
          <path
            className="map-land"
            d="M 40 18 L 48 16 L 50 30 L 42 32 Z"
          />

          {/* Asia - larger landmass */}
          <path
            className="map-land"
            d="M 50 8 L 75 6 L 80 14 L 78 22 L 70 24 L 60 20 Z"
          />

          {/* Southeast Asia - highlighted region */}
          <path
            className="map-land"
            d="M 60 28 L 72 26 L 75 36 L 65 38 Z"
            style={{ fill: "#D1D5DB", opacity: 0.8 }}
          />

          {/* Australia */}
          <path
            className="map-land"
            d="M 72 42 L 78 41 L 79 48 L 73 49 Z"
          />

          {/* Location Indicators */}
          {locations.map((location, idx) => (
            <motion.g
              key={location.name}
              className="location-indicator"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: 0.2 + idx * 0.1,
              }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            >
              {/* Pulse ring */}
              <circle
                className="location-pulse"
                cx={location.x}
                cy={location.y}
                r="3"
                style={{
                  animation: `pulse-ring 2s infinite`,
                  animationDelay: `${location.delay}s`,
                }}
              />

              {/* Main dot */}
              <circle
                className="location-dot"
                cx={location.x}
                cy={location.y}
                r="2"
                style={{
                  animationDelay: `${location.delay}s`,
                }}
              />

              {/* Location label */}
              <text
                className="location-label"
                x={location.x}
                y={location.y - 5}
                style={{
                  animation: `fadeInLabel 0.6s ease-out ${0.2 + idx * 0.1}s both`,
                }}
              >
                {location.name}
              </text>
            </motion.g>
          ))}
        </motion.svg>
      </div>

      <style>{`
        @keyframes fadeInLabel {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
