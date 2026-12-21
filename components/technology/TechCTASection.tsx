"use client";
import React from 'react';
import { motion } from 'motion/react';
import { Globe, Layers, Star, Activity, CheckCircle2 } from 'lucide-react';
import { ComposableMap, Geographies, Geography, Marker, Line } from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function TechCTASection() {
  const LOCATIONS = [
    {
      id: 'usa',
      country: 'USA',
      city: 'Global Headquarters',
      flag: '🇺🇸',
      coordinates: [-74.0060, 40.7128] as [number, number], // New York
    },
    {
      id: 'uae',
      country: 'UAE',
      city: 'Dubai Enterprise Hub',
      flag: '🇦🇪',
      coordinates: [55.2708, 25.2048] as [number, number], // Dubai
    },
    {
      id: 'india',
      country: 'India',
      city: 'R&D & Engineering',
      flag: '🇮🇳',
      coordinates: [77.5946, 12.9716] as [number, number], // Bangalore
    },
    {
      id: 'australia',
      country: 'Australia',
      city: 'APAC Client Delivery',
      flag: '🇦🇺',
      coordinates: [151.2093, -33.8688] as [number, number], // Sydney
    },
  ];

  return (
    <section className="section-spacing px-6 lg:px-16 bg-[#030712] relative overflow-hidden font-sans border-t border-white/5">
      {/* ─────────────────────────────────────────────────────────────
          HOLOGRAPHIC 3D GRID BACKGROUND
          ───────────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center perspective-[2000px]">
        {/* Tilted Floor Grid for 3D Depth */}
        <div className="absolute bottom-[-20%] w-[200%] h-[100%] bg-[linear-gradient(to_right,#0ea5e915_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e915_1px,transparent_1px)] [background-size:60px_60px] [transform:rotateX(60deg)_translateY(100px)] [mask-image:linear-gradient(to_top,#000_10%,transparent_80%)]" />
        
        {/* Deep Ambient Glows */}
        <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-blue-600/15 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 -right-1/4 w-[800px] h-[800px] bg-cyan-500/10 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* ─────────────────────────────────────────────────────────────
              LEFT COLUMN: CONTENT & HUD STATS
              ───────────────────────────────────────────────────────────── */}
          <div className="lg:col-span-4 text-left relative z-20">
            {/* Holographic Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-sm bg-[#0ea5e9]/10 border-l-2 border-[#0ea5e9] mb-6 shadow-[0_0_15px_rgba(14,165,233,0.3)] backdrop-blur-md"
            >
              <Activity className="w-4 h-4 text-[#0ea5e9] animate-pulse" />
              <span className="text-[#0ea5e9] text-xs font-bold uppercase tracking-[0.2em]">
                Global Network Active
              </span>
            </motion.div>

            {/* Main Heading with Cyber Tech Font Vibe */}
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black font-heading tracking-tight text-white leading-[1.1] mb-6"
            >
              Delivering Scale, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-[#3b82f6] to-[#6366f1] relative inline-block">
                Across Borders
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-slate-400 leading-relaxed mb-10 max-w-md font-light border-l border-white/10 pl-4"
            >
              Our distributed infrastructure connects headquarters with top-tier talent in Dubai, India, and Australia — ensuring 24/7 seamless enterprise delivery.
            </motion.p>

            {/* HUD Style Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg"
            >
              {/* Stat 1 */}
              <div className="relative p-4 bg-gradient-to-br from-[#0B1221] to-[#040812] border border-cyan-500/20 rounded-lg overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="text-3xl font-black text-white font-heading tracking-tight">15+</div>
                <div className="text-[10px] text-cyan-400 uppercase tracking-widest mt-1">Countries</div>
              </div>

              {/* Stat 2 */}
              <div className="relative p-4 bg-gradient-to-br from-[#0B1221] to-[#040812] border border-blue-500/20 rounded-lg overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="text-3xl font-black text-white font-heading tracking-tight">250+</div>
                <div className="text-[10px] text-blue-400 uppercase tracking-widest mt-1">Projects</div>
              </div>

              {/* Stat 3 */}
              <div className="relative p-4 bg-gradient-to-br from-[#0B1221] to-[#040812] border border-indigo-500/20 rounded-lg overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="text-3xl font-black text-white font-heading tracking-tight">150+</div>
                <div className="text-[10px] text-indigo-400 uppercase tracking-widest mt-1">Clients</div>
              </div>
            </motion.div>
          </div>

          {/* ─────────────────────────────────────────────────────────────
              RIGHT COLUMN: REAL SHAPE CYBER MAP
              ───────────────────────────────────────────────────────────── */}
          <div className="lg:col-span-8 flex items-center justify-center relative">
            <div className="relative w-full aspect-[16/10] sm:aspect-[18/10] lg:aspect-[2/1] flex items-center justify-center select-none perspective-[1200px]">
              
              <motion.div
                initial={{ opacity: 0, rotateX: 45, rotateY: 10, scale: 0.9 }}
                whileInView={{ opacity: 1, rotateX: 25, rotateY: -5, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" as const }}
                className="w-[120%] h-[120%] absolute flex items-center justify-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <ComposableMap 
                  projection="geoMercator" 
                  projectionConfig={{ scale: 130, center: [40, 20] }} 
                  className="w-full h-full absolute inset-0 overflow-visible drop-shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                >
                  <defs>
                    <linearGradient id="energy-beam" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                      <stop offset="50%" stopColor="#22D3EE" stopOpacity="1" />
                      <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
                    </linearGradient>

                    <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="3" result="blur1" />
                      <feGaussianBlur stdDeviation="8" result="blur2" />
                      <feMerge>
                        <feMergeNode in="blur2" />
                        <feMergeNode in="blur1" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <Geographies geography={geoUrl}>
                    {({ geographies }: { geographies: any[] }) =>
                      geographies.map((geo: any) => (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          fill="rgba(34,211,238,0.02)"
                          stroke="#22d3ee"
                          strokeWidth={0.5}
                          strokeDasharray="3 6"
                          className="animate-[dash_20s_linear_infinite]"
                          style={{
                            default: { outline: "none" },
                            hover: { outline: "none", fill: "rgba(34,211,238,0.08)", transition: "all 0.3s" },
                            pressed: { outline: "none" },
                          }}
                        />
                      ))
                    }
                  </Geographies>

                  {/* Connecting Lines */}
                  <Line
                    from={LOCATIONS[0].coordinates}
                    to={LOCATIONS[1].coordinates}
                    stroke="url(#energy-beam)"
                    strokeWidth={2}
                    className="animate-[dash_3s_linear_infinite]"
                    strokeDasharray="20 100"
                    strokeLinecap="round"
                    filter="url(#neon-glow)"
                  />
                  <Line
                    from={LOCATIONS[1].coordinates}
                    to={LOCATIONS[2].coordinates}
                    stroke="url(#energy-beam)"
                    strokeWidth={2}
                    className="animate-[dash_2s_linear_infinite]"
                    strokeDasharray="15 60"
                    strokeLinecap="round"
                    filter="url(#neon-glow)"
                  />
                  <Line
                    from={LOCATIONS[2].coordinates}
                    to={LOCATIONS[3].coordinates}
                    stroke="url(#energy-beam)"
                    strokeWidth={2}
                    className="animate-[dash_2.5s_linear_infinite]"
                    strokeDasharray="25 80"
                    strokeLinecap="round"
                    filter="url(#neon-glow)"
                  />

                  {/* Location Markers */}
                  {LOCATIONS.map((loc, idx) => (
                    <Marker key={loc.id} coordinates={loc.coordinates}>
                      <g className="cursor-pointer group">
                        {/* Pulse Ring */}
                        <circle r="12" fill="none" stroke="#22d3ee" strokeWidth="1" className="animate-ping" opacity="0.6" />
                        {/* Core Node */}
                        <circle r="4" fill="#0B1221" stroke="#22d3ee" strokeWidth="1.5" filter="url(#neon-glow)" />
                        
                        {/* Tooltip via foreignObject */}
                        <foreignObject x="-150" y="-250" width="300" height="250" className="overflow-visible pointer-events-none">
                          <div 
                            className="w-full h-full flex items-end justify-center pb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{ transform: 'rotateX(-25deg)', transformOrigin: 'bottom center' }}
                          >
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-8 bg-gradient-to-t from-cyan-400 to-transparent origin-bottom animate-pulse" />
                            
                            <div className="relative mb-8">
                              <div className="bg-[#040812]/95 backdrop-blur-md px-3 py-2 border-l-2 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)] flex flex-col gap-1 w-max pointer-events-auto">
                                <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                  {loc.country}
                                </div>
                                <div className="text-sm font-black font-heading text-white tracking-wide flex items-center gap-2">
                                  <span>{loc.city}</span>
                                  <span className="text-base">{loc.flag}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </foreignObject>
                      </g>
                    </Marker>
                  ))}
                </ComposableMap>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
