"use client";
import React, { useMemo, useEffect, useState } from 'react';

export default function WavyGrid() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const paths = useMemo(() => {
    const rows = 20;
    const cols = 50;
    const grid = [];
    
    // Generate 3D points
    for (let i = 0; i <= rows; i++) {
      const row = [];
      for (let j = 0; j <= cols; j++) {
        // x from -1.5 to 1.5 to cover wider area, z from 0 to 1
        const x = (j / cols) * 3 - 1.5;
        const z = i / rows;
        
        // Wavy math: create two hills using gaussian-like bumps or sines
        const hill1 = Math.exp(-((x + 0.5) ** 2 + (z - 0.5) ** 2) * 5) * 0.2;
        const hill2 = Math.exp(-((x - 0.7) ** 2 + (z - 0.3) ** 2) * 4) * 0.15;
        const wave = Math.sin(x * 4 + z * 5) * 0.05;
        
        const y = hill1 + hill2 + wave; 
        
        row.push({ x, y, z });
      }
      grid.push(row);
    }
    
    // Project to 2D
    const projected = grid.map(row => 
      row.map(p => {
        // Simple perspective projection
        // z=0 is front, z=1 is back
        const scale = 1 / (p.z * 1.5 + 0.5); 
        const px = p.x * scale * 400 + 500; // Center at 500
        
        // Base y position pushed down based on z
        const basePy = p.z * 100 + 50; 
        // Subtract height (y) to make hills go up
        const py = basePy - p.y * scale * 250; 
        
        return { px, py };
      })
    );
    
    const pathStrings = [];
    
    // Horizontal lines (connecting points in a row)
    for (let i = 0; i <= rows; i++) {
      let d = `M ${projected[i][0].px} ${projected[i][0].py}`;
      for (let j = 1; j <= cols; j++) {
        // Use smooth bezier curves if possible, or just lines. Lines are fine for dense grid.
        d += ` L ${projected[i][j].px} ${projected[i][j].py}`;
      }
      pathStrings.push(d);
    }
    
    // Vertical lines (connecting points in a column)
    for (let j = 0; j <= cols; j++) {
      let d = `M ${projected[0][j].px} ${projected[0][j].py}`;
      for (let i = 1; i <= rows; i++) {
        d += ` L ${projected[i][j].px} ${projected[i][j].py}`;
      }
      pathStrings.push(d);
    }
    
    return pathStrings;
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute bottom-0 left-0 w-full h-[55%] z-0 pointer-events-none overflow-hidden" 
         style={{ 
           maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%)', 
           WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 100%)' 
         }}>
      <svg viewBox="0 0 1000 250" preserveAspectRatio="none" className="w-full h-full opacity-40">
        {/* Glow effect filter */}
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g stroke="rgba(6, 182, 212, 0.6)" strokeWidth="0.5" fill="none" filter="url(#glow)">
          {paths.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </svg>
    </div>
  );
}
