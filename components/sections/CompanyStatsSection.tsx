"use client";
import React, { useEffect, useRef } from "react";
import { motion, useInView, animate } from "motion/react";

function AnimatedCounter({ value, suffix, color }: { value: number; suffix: string; color: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView && ref.current) {
      const controls = animate(0, value, {
        duration: 2.5,
        ease: "easeOut" as const,
        onUpdate(v) {
          if (ref.current) {
            ref.current.textContent = Math.round(v) + suffix;
          }
        }
      });
      return () => controls.stop();
    }
  }, [inView, value, suffix]);

  return (
    <h3 
      ref={ref} 
      className={`text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br ${color} mb-2 sm:mb-3 font-heading tracking-tighter drop-shadow-sm min-h-[1.2em] flex items-center justify-center`}
    >
      0{suffix}
    </h3>
  );
}

export default function CompanyStatsSection() {
  const stats = [
    { value: 50, suffix: "+", label: "Projects Delivered", color: "from-blue-400 to-blue-200" },
    { value: 25, suffix: "+", label: "Technologies Mastered", color: "from-cyan-400 to-cyan-200" },
    { value: 15, suffix: "+", label: "Industries Served", color: "from-indigo-400 to-indigo-200" },
    { value: 8, suffix: "+", label: "Years of Excellence", color: "from-blue-500 to-cyan-300" },
  ];

  return (
    <section className="section-spacing-sm px-6 lg:px-12 relative bg-[#0B1121] overflow-hidden border-y border-white/5">
      {/* Background glow effects */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none translate-x-1/3 translate-y-1/3" />
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 sm:gap-y-16 gap-x-4 sm:gap-x-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="text-center flex flex-col items-center justify-center relative group"
            >
              {/* Dividers for desktop (not on the last element) */}
              {index < stats.length - 1 && (
                <div className="hidden md:block absolute -right-4 lg:-right-4 top-1/2 -translate-y-1/2 w-[1px] h-24 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
              )}
              
              <AnimatedCounter value={stat.value} suffix={stat.suffix} color={stat.color} />
              
              <p className="text-xs sm:text-sm md:text-base font-semibold text-slate-400 uppercase tracking-[0.12em] sm:tracking-[0.2em] px-1 sm:px-2 leading-snug group-hover:text-white transition-colors duration-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
