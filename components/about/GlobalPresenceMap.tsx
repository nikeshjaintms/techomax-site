"use client";
import React from "react";
import { motion } from "motion/react";
import { Activity, Globe2, Zap, ShieldCheck } from "lucide-react";

export default function GlobalPresenceMap() {
  const stats = [
    { num: "15+", label: "COUNTRIES", icon: <Globe2 size={16} /> },
    { num: "250+", label: "PROJECTS", icon: <Zap size={16} /> },
    { num: "150+", label: "CLIENTS", icon: <ShieldCheck size={16} /> }
  ];

  const locations = [
    { id: 'usa', name: 'USA', top: '34.3%', left: '22.2%' },
    { id: 'uk', name: 'UK', top: '26.8%', left: '47.1%' },
    { id: 'dubai', name: 'Dubai', top: '42.6%', left: '63.3%' },
    { id: 'india', name: 'India', top: '43.0%', left: '70.5%' },
    { id: 'aus', name: 'Australia', top: '70.0%', left: '85.9%' }
  ];

  return (
    <section className="section-spacing relative w-full bg-[#050914] text-white overflow-hidden">
      
      {/* Premium Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Deep ambient glow */}
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[120px] mix-blend-screen" />
        
        {/* Subtle perspective grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '3rem 3rem',
            transform: 'perspective(1000px) rotateX(60deg) scale(2.5) translateY(10%)',
            transformOrigin: 'bottom center'
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[45%_55%] gap-16 lg:gap-8 items-center min-h-[650px]">
        
        {/* Left Column: Content */}
        <div className="flex flex-col items-start pr-0 lg:pr-12">
          
          {/* Glassmorphic Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md mb-8 shadow-[0_0_20px_rgba(34,211,238,0.1)]"
          >
            <Activity size={14} className="text-cyan-400" />
            <span className="text-xs font-semibold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 uppercase">
              Global Network Active
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-white tracking-tight mb-6"
          >
            Delivering Scale,<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">
              Across Borders.
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" as const }}
            className="text-[17px] leading-relaxed text-slate-300 mb-12 max-w-[500px] font-light"
          >
            Our distributed infrastructure connects headquarters with top-tier talent worldwide. We ensure 24/7 seamless enterprise delivery with localized expertise and global standards.
          </motion.p>

          {/* Premium Stat Boxes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" as const }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full"
          >
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="group relative bg-white/[0.02] border border-white/[0.05] hover:border-cyan-500/30 rounded-xl p-5 transition-all duration-300 overflow-hidden hover:bg-white/[0.04]"
              >
                {/* Hover Gradient Effect inside card */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <div className="text-cyan-500/70 mb-3 group-hover:text-cyan-400 transition-colors">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-white mb-1 tracking-tight">{stat.num}</div>
                  <div className="text-[11px] font-semibold tracking-[0.15em] text-slate-400 uppercase group-hover:text-slate-300 transition-colors">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>


        {/* Right Column: Premium Map */}
        <div className="relative w-full flex items-center justify-center mt-8 lg:mt-0">
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="relative w-full aspect-[950/620]"
          >
            {/* Detailed Map Background */}
            <div 
              className="absolute inset-0 opacity-[0.25] mix-blend-lighten"
              style={{ 
                backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg")',
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                filter: 'invert(1) drop-shadow(0 0 10px rgba(34,211,238,0.3))'
              }}
            />

            {/* Connecting lines with animated dashes */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
               {/* Connections USA -> UK -> Dubai -> India -> Australia */}
               <motion.path 
                 d="M 22.2 34.3 Q 34.5 18 47.1 26.8" 
                 fill="none" 
                 stroke="url(#line-grad)" 
                 strokeWidth="0.4"
                 strokeDasharray="1.5 2"
                 initial={{ strokeDashoffset: 30, opacity: 0 }}
                 whileInView={{ strokeDashoffset: 0, opacity: 0.6 }}
                 viewport={{ once: true }}
                 transition={{ duration: 2, ease: "easeInOut" }}
               />
               <motion.path 
                 d="M 47.1 26.8 Q 57 32 63.3 42.6" 
                 fill="none" 
                 stroke="url(#line-grad)" 
                 strokeWidth="0.4"
                 strokeDasharray="1.5 2"
                 initial={{ strokeDashoffset: -30, opacity: 0 }}
                 whileInView={{ strokeDashoffset: 0, opacity: 0.6 }}
                 viewport={{ once: true }}
                 transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
               />
               <motion.path 
                 d="M 63.3 42.6 Q 67 39 70.5 43.0" 
                 fill="none" 
                 stroke="url(#line-grad)" 
                 strokeWidth="0.4"
                 strokeDasharray="1.5 2"
                 initial={{ strokeDashoffset: 30, opacity: 0 }}
                 whileInView={{ strokeDashoffset: 0, opacity: 0.6 }}
                 viewport={{ once: true }}
                 transition={{ duration: 2, ease: "easeInOut", delay: 1 }}
               />
               <motion.path 
                 d="M 70.5 43.0 Q 81 53 85.9 70.0" 
                 fill="none" 
                 stroke="url(#line-grad)" 
                 strokeWidth="0.4"
                 strokeDasharray="1.5 2"
                 initial={{ strokeDashoffset: 30, opacity: 0 }}
                 whileInView={{ strokeDashoffset: 0, opacity: 0.6 }}
                 viewport={{ once: true }}
                 transition={{ duration: 2, ease: "easeInOut", delay: 1.5 }}
               />

               <defs>
                 <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
                    <stop offset="50%" stopColor="#22d3ee" stopOpacity="1" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                 </linearGradient>
               </defs>
            </svg>

            {/* Glowing Hub Nodes */}
            {locations.map((node, i) => (
              <div
                key={node.id}
                className="absolute z-10 group"
                style={{ top: node.top, left: node.left, transform: 'translate(-50%, -50%)' }}
              >
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 150, delay: 0.5 + i * 0.2 }}
                >
                  {/* Node Ring & Pulse */}
                  <div className="relative flex items-center justify-center w-6 h-6">
                    <span className="absolute inset-0 animate-ping rounded-full bg-cyan-400 opacity-30 duration-1000"></span>
                    <div className="relative w-3 h-3 rounded-full bg-white shadow-[0_0_15px_#22d3ee] border-2 border-cyan-400" />
                    
                    {/* Tooltip on hover */}
                    <div className="absolute top-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap bg-slate-900/90 border border-slate-700 text-white text-xs py-1 px-3 rounded-full backdrop-blur-md shadow-xl">
                      {node.name}
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}

            {/* Premium Animated Slashes */}
            <motion.div 
              initial={{ width: 0, opacity: 0, rotate: -45 }}
              whileInView={{ width: 30, opacity: 1, rotate: -45 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute top-[35%] left-[58%] h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_#22d3ee]"
            />
            <motion.div 
              initial={{ width: 0, opacity: 0, rotate: -45 }}
              whileInView={{ width: 20, opacity: 1, rotate: -45 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="absolute top-[60%] left-[80%] h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_10px_#3b82f6]"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
