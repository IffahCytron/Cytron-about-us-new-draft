import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * TeamPhotoCarousel Component
 * 
 * Features:
 * - Smooth fade transitions between team photos
 * - Auto-play with configurable interval
 * - Pause on hover
 * - Minimal navigation dots
 * - Elegant, premium B2B design
 * - Responsive layout
 */

interface TeamPhoto {
  id: number;
  label: string;
  color?: string; // Placeholder background color
}

interface TeamPhotoCarouselProps {
  items?: TeamPhoto[];
  autoPlayInterval?: number;
}

export default function TeamPhotoCarousel({
  items = [
    { id: 1, label: "Team Member 1", color: "from-blue-400 to-cyan-300" },
    { id: 2, label: "Team Member 2", color: "from-cyan-400 to-blue-300" },
    { id: 3, label: "Team Member 3", color: "from-blue-300 to-cyan-400" },
  ],
  autoPlayInterval = 5000,
}: TeamPhotoCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [direction, setDirection] = useState(0);

  // Auto-play effect
  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [isHovered, items.length, autoPlayInterval]);

  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 100 : -100,
    }),
    center: {
      zIndex: 1,
      opacity: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      zIndex: 0,
      opacity: 0,
      x: dir > 0 ? -100 : 100,
    }),
  };

  return (
    <div className="w-full">
      <style>{`
        /* Team Photo Carousel Container */
        .team-carousel-wrapper {
          position: relative;
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
          background: white;
          border-radius: 1.25rem;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(59, 130, 246, 0.12);
          border: 1px solid rgba(59, 130, 246, 0.08);
        }

        .team-carousel-container {
          position: relative;
          width: 100%;
          padding-bottom: 66.67%; /* 3:2 aspect ratio */
          background: linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%);
          overflow: hidden;
        }

        .team-carousel-inner {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .team-slide {
          position: absolute;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          font-weight: 600;
          color: white;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        /* Navigation Controls */
        .carousel-nav-container {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          padding: 1.5rem;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.3), transparent);
          z-index: 10;
        }

        .carousel-nav-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          color: #1F2937;
          flex-shrink: 0;
        }

        .carousel-nav-button:hover {
          background: white;
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .carousel-nav-button:active {
          transform: scale(0.95);
        }

        .carousel-dots {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }

        .carousel-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.6);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }

        .carousel-dot.active {
          background: white;
          width: 24px;
          border-radius: 4px;
        }

        .carousel-dot:hover {
          background: rgba(255, 255, 255, 0.9);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .team-carousel-wrapper {
            border-radius: 1rem;
          }

          .carousel-nav-container {
            padding: 1rem;
            gap: 0.75rem;
          }

          .carousel-nav-button {
            width: 36px;
            height: 36px;
            font-size: 0.9rem;
          }

          .carousel-dot {
            width: 6px;
            height: 6px;
          }

          .carousel-dot.active {
            width: 20px;
          }
        }

        @media (max-width: 480px) {
          .team-carousel-wrapper {
            border-radius: 0.75rem;
          }

          .carousel-nav-container {
            padding: 0.75rem;
            gap: 0.5rem;
          }

          .carousel-nav-button {
            width: 32px;
            height: 32px;
            font-size: 0.85rem;
          }

          .carousel-dot {
            width: 5px;
            height: 5px;
          }

          .carousel-dot.active {
            width: 16px;
          }
        }
      `}</style>

      <div
        className="team-carousel-wrapper"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="team-carousel-container">
          <div className="team-carousel-inner">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  opacity: { duration: 0.6 },
                  x: { type: "spring", stiffness: 300, damping: 30 },
                }}
                className="team-slide"
                style={{
                  background: `linear-gradient(135deg, ${
                    items[currentIndex].color?.split(" ")[1] || "#3B82F6"
                  }, ${items[currentIndex].color?.split(" ")[3] || "#06B6D4"})`,
                }}
              >
                <div className="text-center">
                  <div className="text-5xl md:text-6xl font-bold mb-2">
                    {items[currentIndex].id}
                  </div>
                  <div className="text-lg md:text-xl font-medium">
                    {items[currentIndex].label}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="carousel-nav-container">
            <button
              className="carousel-nav-button"
              onClick={goToPrevious}
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="carousel-dots">
              {items.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${index === currentIndex ? "active" : ""}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === currentIndex}
                />
              ))}
            </div>

            <button
              className="carousel-nav-button"
              onClick={goToNext}
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Slide Counter */}
      <div className="text-center mt-4 text-sm text-gray-600">
        <span className="font-medium text-gray-900">{currentIndex + 1}</span>
        <span className="text-gray-400"> / {items.length}</span>
      </div>
    </div>
  );
}
