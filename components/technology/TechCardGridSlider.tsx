"use client";
import React, { useState, useEffect, useRef } from 'react';

export interface TechCardGridSliderProps {
  children: React.ReactNode;
  className?: string;
}

export default function TechCardGridSlider({
  children,
  className = ''
}: TechCardGridSliderProps) {
  const items = React.Children.toArray(children).filter(Boolean);
  const totalCards = items.length;

  const [cardsPerView, setCardsPerView] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Touch / swipe support
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, totalCards - Math.min(cardsPerView, totalCards));

  // Auto clamp when screen resize changes maxIndex
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  // If 3 or fewer cards (or <= cardsPerView), display as standard single row grid without slider
  if (totalCards <= cardsPerView) {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full ${className}`}>
        {items}
      </div>
    );
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div className={`w-full relative ${className}`}>
      {/* Slider Header / Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 px-1">
        {/* Counter Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-50 border border-[#E2EBFB] text-xs font-bold text-slate-800 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
          <span>
            Showing <strong className="text-blue-600">{currentIndex + 1}</strong> –{' '}
            <strong className="text-blue-600">
              {Math.min(currentIndex + cardsPerView, totalCards)}
            </strong>{' '}
            of <strong className="text-slate-800">{totalCards}</strong> Platforms
          </span>
        </div>
      </div>

      {/* Slider Track Container */}
      <div
        className="overflow-hidden -mx-4 py-6 -my-6"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-[0.16,1,0.3,1] will-change-transform"
          style={{
            transform: `translate3d(-${currentIndex * (100 / cardsPerView)}%, 0, 0)`,
          }}
        >
          {items.map((child, idx) => (
            <div
              key={idx}
              className="shrink-0 px-4"
              style={{ width: `${100 / cardsPerView}%` }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          BOTTOM SLIDER PAGINATION DOTS (Hover to Slide!)
          ───────────────────────────────────────────────────────────── */}
      <div className="mt-8 flex items-center justify-center">
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/90 dark:bg-slate-800/90 border border-[#E2EBFB] shadow-[0_10px_30px_-10px_rgba(8,28,70,0.14)] backdrop-blur-xl">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
            const isActive = currentIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onMouseEnter={() => setCurrentIndex(idx)}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Hover or click to view slide ${idx + 1}`}
                className="relative group/dot py-2 px-1.5 flex items-center justify-center cursor-pointer focus:outline-none"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-10 h-3 bg-gradient-to-r from-[#2563EB] to-[#3B82F6] scale-105'
                      : 'w-3 h-3 bg-[#CBD5E1] group-hover/dot:bg-blue-600/70 group-hover/dot:scale-125'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
