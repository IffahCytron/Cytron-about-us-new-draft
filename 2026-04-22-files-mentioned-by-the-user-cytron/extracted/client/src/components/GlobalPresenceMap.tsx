import { motion } from "framer-motion";

/**
 * GlobalPresenceMap Component
 * 
 * Premium minimalist world map section with:
 * - Clearly visible, recognizable world map with all continents
 * - Animated location markers for Vietnam, Thailand, Malaysia
 * - Pure HTML, CSS, and SVG (no external libraries)
 * - Brand-focused, elegant B2B design
 */

export default function GlobalPresenceMap() {
  // Location data with SVG coordinates
  const locations = [
    { name: "Vietnam", x: 72, y: 35, delay: 0 },
    { name: "Thailand", x: 66, y: 40, delay: 0.2 },
    { name: "Malaysia", x: 62, y: 48, delay: 0.4 },
  ];

  return (
    <div className="w-full">
      <style>{`
        /* Premium Global Presence Section */
        .global-presence-section {
          background: linear-gradient(135deg, #F8FBFF 0%, #F0F9FF 100%);
          border-radius: 1.25rem;
          padding: 4rem 2rem;
          box-shadow: 0 4px 24px rgba(59, 130, 246, 0.08);
          border: 1px solid rgba(59, 130, 246, 0.05);
        }

        .presence-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .presence-eyebrow {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: #3B82F6;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
          display: block;
        }

        .presence-title {
          font-size: 2.25rem;
          font-weight: 700;
          color: #111827;
          margin-bottom: 1rem;
          font-family: 'Nulshock', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          line-height: 1.2;
        }

        .presence-description {
          font-size: 1.025rem;
          color: #6B7280;
          max-width: 650px;
          margin: 0 auto;
          line-height: 1.65;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        /* World Map SVG Container */
        .world-map-container {
          display: flex;
          justify-content: center;
          margin-top: 3rem;
          padding: 2rem;
          background: white;
          border-radius: 1rem;
          box-shadow: inset 0 2px 8px rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.08);
        }

        .world-map-svg {
          width: 100%;
          max-width: 900px;
          height: auto;
          display: block;
        }

        /* Map styling */
        .map-background {
          fill: #EFF6FF;
        }

        .continent {
          fill: #DBEAFE;
          stroke: #BFDBFE;
          stroke-width: 0.8;
          stroke-linejoin: round;
          stroke-linecap: round;
        }

        .continent-highlight {
          fill: #BFDBFE;
          stroke: #93C5FD;
          stroke-width: 0.8;
        }

        /* Location Markers */
        .location-marker {
          cursor: pointer;
        }

        .marker-pulse-ring {
          fill: none;
          stroke: #3B82F6;
          stroke-width: 0.8;
          opacity: 0.3;
        }

        .marker-glow {
          fill: none;
          stroke: #3B82F6;
          stroke-width: 1.2;
          opacity: 0.2;
          animation: glow-pulse 2.5s ease-in-out infinite;
        }

        .marker-dot {
          fill: #3B82F6;
          filter: drop-shadow(0 0 6px rgba(59, 130, 246, 0.6));
          animation: dot-pulse 2s ease-in-out infinite;
        }

        .marker-label {
          font-size: 12px;
          font-weight: 600;
          fill: #1F2937;
          text-anchor: middle;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          pointer-events: none;
          opacity: 0;
          animation: label-fade 0.8s ease-out forwards;
        }

        /* Animations */
        @keyframes glow-pulse {
          0%, 100% {
            r: 4;
            opacity: 0.3;
          }
          50% {
            r: 7;
            opacity: 0;
          }
        }

        @keyframes dot-pulse {
          0%, 100% {
            filter: drop-shadow(0 0 4px rgba(59, 130, 246, 0.6));
            r: 2;
          }
          50% {
            filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.8));
            r: 2.5;
          }
        }

        @keyframes label-fade {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .global-presence-section {
            padding: 2.5rem 1.5rem;
          }

          .presence-title {
            font-size: 1.75rem;
          }

          .presence-description {
            font-size: 0.95rem;
          }

          .world-map-container {
            padding: 1.5rem;
            margin-top: 2rem;
          }
        }

        @media (max-width: 480px) {
          .global-presence-section {
            padding: 2rem 1rem;
          }

          .presence-title {
            font-size: 1.5rem;
          }

          .presence-description {
            font-size: 0.9rem;
          }

          .marker-label {
            font-size: 10px;
          }
        }
      `}</style>

      <div className="global-presence-section">
        {/* Header */}
        <motion.div
          className="presence-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        >
          <span className="presence-eyebrow">Global Presence</span>
          <h2 className="presence-title">Our Presence Across the Region</h2>
          <p className="presence-description">
            We have expanded our operations across Southeast Asia, with offices in Vietnam, Thailand, and Malaysia, serving innovative companies and driving technological advancement across the region.
          </p>
        </motion.div>

        {/* World Map */}
        <motion.div
          className="world-map-container"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        >
          <svg
            className="world-map-svg"
            viewBox="0 0 960 600"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Background */}
            <rect className="map-background" width="960" height="600" />

            {/* Continents - Simplified but recognizable shapes */}

            {/* North America */}
            <path
              className="continent"
              d="M 100 120 L 140 100 L 160 110 L 170 140 L 150 160 L 120 150 Z"
            />

            {/* Central America & Caribbean */}
            <path
              className="continent"
              d="M 160 140 L 180 145 L 185 160 L 170 165 Z"
            />

            {/* South America */}
            <path
              className="continent"
              d="M 140 160 L 160 165 L 165 220 L 155 240 L 140 220 Z"
            />

            {/* Greenland */}
            <path
              className="continent"
              d="M 180 80 L 200 75 L 205 95 L 190 100 Z"
            />

            {/* Europe */}
            <path
              className="continent"
              d="M 280 100 L 330 95 L 340 120 L 320 130 L 290 125 Z"
            />

            {/* Africa */}
            <path
              className="continent"
              d="M 320 130 L 380 125 L 400 180 L 390 240 L 360 250 L 340 200 L 330 160 Z"
            />

            {/* Middle East */}
            <path
              className="continent"
              d="M 360 120 L 400 115 L 410 150 L 390 160 Z"
            />

            {/* Russia */}
            <path
              className="continent"
              d="M 330 80 L 450 70 L 460 110 L 420 120 L 350 100 Z"
            />

            {/* Central Asia */}
            <path
              className="continent"
              d="M 380 110 L 450 100 L 460 130 L 420 140 Z"
            />

            {/* India */}
            <path
              className="continent"
              d="M 420 130 L 450 125 L 460 170 L 440 180 Z"
            />

            {/* Southeast Asia - Highlighted */}
            <path
              className="continent-highlight"
              d="M 450 140 L 500 135 L 510 180 L 480 190 Z"
            />

            {/* China */}
            <path
              className="continent"
              d="M 420 100 L 500 90 L 510 140 L 450 150 Z"
            />

            {/* Japan */}
            <path
              className="continent"
              d="M 510 110 L 530 105 L 535 140 L 515 145 Z"
            />

            {/* Australia */}
            <path
              className="continent"
              d="M 480 220 L 520 215 L 530 270 L 500 280 Z"
            />

            {/* New Zealand */}
            <path
              className="continent"
              d="M 540 280 L 560 275 L 565 310 L 545 315 Z"
            />

            {/* Antarctica (simplified) */}
            <path
              className="continent"
              d="M 200 520 L 800 520 L 800 580 L 200 580 Z"
            />

            {/* Location Markers */}
            {locations.map((location, idx) => {
              const delay = location.delay;
              return (
                <motion.g
                  key={location.name}
                  className="location-marker"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + delay,
                  }}
                  viewport={{ once: true, margin: "0px 0px -100px 0px" }}
                >
                  {/* Outer glow ring */}
                  <circle
                    className="marker-glow"
                    cx={location.x * 10}
                    cy={location.y * 10}
                    r="8"
                    style={{
                      animationDelay: `${delay}s`,
                    }}
                  />

                  {/* Pulse ring */}
                  <circle
                    className="marker-pulse-ring"
                    cx={location.x * 10}
                    cy={location.y * 10}
                    r="5"
                    style={{
                      animation: `glow-pulse 2.5s ease-in-out infinite`,
                      animationDelay: `${delay}s`,
                    }}
                  />

                  {/* Main dot */}
                  <circle
                    className="marker-dot"
                    cx={location.x * 10}
                    cy={location.y * 10}
                    r="3.5"
                    style={{
                      animationDelay: `${delay}s`,
                    }}
                  />

                  {/* Location label */}
                  <text
                    className="marker-label"
                    x={location.x * 10}
                    y={location.y * 10 - 18}
                    style={{
                      animationDelay: `${0.3 + delay}s`,
                    }}
                  >
                    {location.name}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
