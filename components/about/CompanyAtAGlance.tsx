"use client";
import React, { useEffect, useRef } from "react";
import { motion, useInView, animate } from "motion/react";
import Image from "next/image";

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView && ref.current) {
      const controls = animate(0, value, {
        duration: 2.5,
        ease: "easeOut" as const,
        onUpdate(v) {
          if (ref.current) {
            ref.current.textContent = Math.round(v).toString();
          }
        }
      });
      return () => controls.stop();
    }
  }, [value, inView]);

  return <span ref={ref}>0</span>;
}

export default function CompanyAtAGlance() {
  const stats = [
    { number: 400, suffix: "+", label: "In-house experts" },
    { number: 650, suffix: "+", label: "Completed projects" },
    { number: 15, suffix: "+", label: "Years of experience" },
  ];

  const locations = [
    { name: "USA", top: "34.3%", left: "22.2%" },
    { name: "Dubai", top: "42.6%", left: "63.3%" },
    { name: "India", top: "43.0%", left: "70.5%" },
  ];

  return (
    <section className="relative w-full bg-[#050914] text-white pt-12 md:pt-16 pb-0 overflow-hidden font-sans border-y border-white/[0.05]">
      
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-900/20 rounded-full blur-[120px] mix-blend-screen" />
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          className="absolute inset-0 object-cover object-center opacity-[0.4] mix-blend-luminosity grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-[#050914]" />
      </div>
      
      {/* Top Header & Stats */}
      <div className="relative z-10 max-w-[1000px] mx-auto px-6 text-center">
        <div className="flex justify-center mb-10 md:mb-12">
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 uppercase border border-cyan-500/20 px-4 py-1.5 rounded-full bg-cyan-500/5 backdrop-blur-sm shadow-[0_0_15px_rgba(34,211,238,0.1)]">
            Techomax at a glance
          </span>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-24 mb-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="text-center group"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.15)] group-hover:scale-105 transition-transform duration-300">
                <AnimatedNumber value={stat.number} /><span className="text-cyan-400">{stat.suffix}</span>
              </div>
              <div className="text-slate-400 text-[11px] md:text-xs font-semibold tracking-[0.15em] uppercase group-hover:text-cyan-100 transition-colors duration-300">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Map Section */}
      <div className="relative z-10 max-w-[1100px] mx-auto w-full px-4 sm:px-6 pointer-events-none mt-4 sm:mt-6">
        <div className="relative w-full max-w-[780px] aspect-[950/620] mx-auto">
          {/* The SVG Map */}
          <div
            className="absolute inset-0 w-full h-full opacity-[0.3] mix-blend-lighten bg-no-repeat bg-center bg-[length:100%_100%]"
            style={{
              backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg")',
              filter: 'invert(1) drop-shadow(0 0 8px rgba(34,211,238,0.2))'
            }}
          />

          {/* Location Pins */}
          {locations.map((loc, i) => (
            <div
              key={loc.name}
              className="absolute"
              style={{
                top: loc.top,
                left: loc.left,
                transform: "translate(-50%, -26px)",
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45 + i * 0.15, duration: 0.45 }}
                className="flex flex-col items-center"
              >
                {/* Location Pin (tip anchored at bottom center) */}
                <svg
                  width="22"
                  height="26"
                  viewBox="0 0 24 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="drop-shadow-[0_0_8px_rgba(34,211,238,0.65)] text-cyan-400 sm:w-[24px] sm:h-[28px]"
                >
                  <path d="M12 0C5.372 0 0 5.372 0 12c0 8.5 12 18 12 18s12-9.5 12-18c0-6.628-5.372-12-12-12z" fill="currentColor"/>
                  <circle cx="12" cy="11" r="4" fill="#050914"/>
                </svg>

                <span className="text-white/95 font-semibold mt-1 text-[9px] sm:text-[10px] uppercase tracking-widest bg-[#050914]/70 border border-white/15 px-2 py-0.5 rounded backdrop-blur-md shadow-lg whitespace-nowrap">
                  {loc.name}
                </span>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
