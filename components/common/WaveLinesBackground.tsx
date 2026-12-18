import React, { useId } from "react";

interface WaveLinesBackgroundProps {
  className?: string;
  strokeColor?: string;
}

export default function WaveLinesBackground({
  className = "",
  strokeColor = "#2563EB",
}: WaveLinesBackgroundProps) {
  const uid = useId().replace(/:/g, "");
  const desktopGradId = `waveDesktop-${uid}`;
  const mobileGradId = `waveMobile-${uid}`;
  const desktopLines = 18;
  const mobileLines = 11;

  return (
    <>
      {/* Mobile View: Same Left-Side Flowing Wave Vector, Proportioned for Mobile */}
      <div
        aria-hidden="true"
        className={`md:hidden pointer-events-none select-none absolute top-0 left-0 z-0 overflow-hidden w-[180px] sm:w-[250px] h-full opacity-25 ${className}`}
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0) 100%)",
        }}
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 260 800"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={mobileGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.4" />
              <stop offset="50%" stopColor={strokeColor} stopOpacity="1" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.4" />
            </linearGradient>
          </defs>
          {Array.from({ length: mobileLines }).map((_, i) => (
            <path
              key={i}
              d={`M ${-90 + i * 16} -60 C ${35 + i * 20} 240, ${60 + i * 21} 540, ${-90 + i * 16} 860`}
              stroke={`url(#${mobileGradId})`}
              strokeWidth="1.15"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>

      {/* Desktop View: Original Concentric Wave Vector (Unchanged) */}
      <div
        aria-hidden="true"
        className={`hidden md:block pointer-events-none select-none absolute top-0 left-0 z-0 overflow-hidden md:w-[550px] md:h-full opacity-35 ${className}`}
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 500 800"
          fill="none"
          preserveAspectRatio="xMinYMid slice"
        >
          <defs>
            <linearGradient id={desktopGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.35" />
              <stop offset="50%" stopColor={strokeColor} stopOpacity="1" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.35" />
            </linearGradient>
          </defs>
          {Array.from({ length: desktopLines }).map((_, i) => (
            <path
              key={i}
              d={`M ${-160 + i * 14} -60 C ${90 + i * 20} 240, ${140 + i * 22} 540, ${-160 + i * 14} 860`}
              stroke={`url(#${desktopGradId})`}
              strokeWidth="1.2"
            />
          ))}
        </svg>
      </div>
    </>
  );
}
