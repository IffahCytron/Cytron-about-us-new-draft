/**
 * TrustedPartnersCarousel Component
 * 
 * Features:
 * - Horizontal auto-scrolling logo row
 * - Infinite smooth loop (CSS animation)
 * - Pause on hover
 * - Grayscale by default
 * - Full color + scale on hover
 */

export default function TrustedPartnersCarousel() {
  // Partner logos - using placeholder company names
  const partners = [
    { name: "Partner 1", initials: "P1" },
    { name: "Partner 2", initials: "P2" },
    { name: "Partner 3", initials: "P3" },
    { name: "Partner 4", initials: "P4" },
    { name: "Partner 5", initials: "P5" },
    { name: "Partner 6", initials: "P6" },
    { name: "Partner 7", initials: "P7" },
    { name: "Partner 8", initials: "P8" },
  ];

  return (
    <div className="w-full">
      <style>{`
        /* Carousel Container */
        .partners-carousel-wrapper {
          width: 100%;
          overflow: hidden;
          background: linear-gradient(to right, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 10%, rgba(255, 255, 255, 0) 90%, rgba(255, 255, 255, 1) 100%);
          padding: 2rem 0;
          border-radius: 0.5rem;
        }

        .partners-carousel {
          display: flex;
          gap: 3rem;
          animation: scroll-infinite 30s linear infinite;
          width: fit-content;
        }

        .partners-carousel:hover {
          animation-play-state: paused;
        }

        /* Logo Item */
        .partner-logo {
          flex: 0 0 auto;
          width: 140px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          border-radius: 0.75rem;
          border: 1px solid #E5E7EB;
          font-size: 0.875rem;
          font-weight: 600;
          color: #9CA3AF;
          transition: all 0.3s ease;
          filter: grayscale(100%);
          opacity: 0.7;
          cursor: pointer;
        }

        .partner-logo:hover {
          filter: grayscale(0%);
          opacity: 1;
          transform: scale(1.08);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
          border-color: #3B82F6;
        }

        /* Infinite scroll animation */
        @keyframes scroll-infinite {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-140px * 8 - 3rem * 8));
          }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .partners-carousel {
            gap: 2rem;
          }

          .partner-logo {
            width: 120px;
            height: 70px;
            font-size: 0.8rem;
          }

          @keyframes scroll-infinite {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(calc(-120px * 8 - 2rem * 8));
            }
          }
        }

        @media (max-width: 480px) {
          .partners-carousel {
            gap: 1.5rem;
          }

          .partner-logo {
            width: 100px;
            height: 60px;
            font-size: 0.75rem;
          }

          @keyframes scroll-infinite {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(calc(-100px * 8 - 1.5rem * 8));
            }
          }
        }
      `}</style>

      <div className="partners-carousel-wrapper">
        <div className="partners-carousel">
          {/* Render partners twice for seamless loop */}
          {[...partners, ...partners].map((partner, idx) => (
            <div key={idx} className="partner-logo">
              {partner.initials}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
