"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Target, Eye, Compass, Play } from 'lucide-react';

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = Math.max(1, Math.floor(target / (duration / 16)));
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="text-[40px] font-bold text-slate-800 font-heading tracking-tight">
      {count}{suffix}
    </span>
  );
}

export default function MissionAndVision() {
  return (
    <section className="section-spacing bg-slate-50 relative overflow-hidden">
      
      {/* 1. How We Got Here (Stats) */}
      <div className="max-w-[1000px] mx-auto px-6 text-center mb-16 relative z-10">
        <h2 className="section-title mb-16">
          How We Got Here
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Stat 1 */}
          <div className="flex flex-col items-center">
            <div className="relative mb-4 flex flex-col items-center">
              {/* Antenna */}
              <div className="w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_10px_#2F6BFF]" />
              <div className="w-[1.5px] h-8 bg-slate-800/20" />
              {/* Red Dome -> Navy Dome */}
              <div className="w-12 h-6 bg-[#123B8F] rounded-t-full border-b-2 border-slate-800 relative z-10" />
              {/* Animated Light beam */}
              <motion.div 
                animate={{ opacity: [0.5, 0.9, 0.5], scaleY: [0.95, 1.05, 0.95] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transformOrigin: 'top' }}
                className="absolute top-full left-1/2 -translate-x-1/2 w-28 h-24 bg-gradient-to-b from-[#2F6BFF]/60 to-transparent pointer-events-none" 
              />
            </div>
            <CountUpNumber target={15} suffix="+" />
            <p className="text-sm font-semibold text-slate-500 mt-1">Years of Experience</p>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center">
            <div className="relative mb-4 flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-[#6EA8FF] shadow-[0_0_10px_#6EA8FF]" />
              <div className="w-[1.5px] h-8 bg-slate-800/20" />
              <div className="w-12 h-6 bg-[#123B8F] rounded-t-full border-b-2 border-slate-800 relative z-10" />
              <motion.div 
                animate={{ opacity: [0.5, 0.9, 0.5], scaleY: [0.95, 1.05, 0.95] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transformOrigin: 'top' }}
                className="absolute top-full left-1/2 -translate-x-1/2 w-28 h-24 bg-gradient-to-b from-[#6EA8FF]/60 to-transparent pointer-events-none" 
              />
            </div>
            <CountUpNumber target={88} suffix="+" />
            <p className="text-sm font-semibold text-slate-500 mt-1">Tech Individuals</p>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center">
            <div className="relative mb-4 flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_10px_#2F6BFF]" />
              <div className="w-[1.5px] h-8 bg-slate-800/20" />
              <div className="w-12 h-6 bg-[#123B8F] rounded-t-full border-b-2 border-slate-800 relative z-10" />
              <motion.div 
                animate={{ opacity: [0.5, 0.9, 0.5], scaleY: [0.95, 1.05, 0.95] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', transformOrigin: 'top' }}
                className="absolute top-full left-1/2 -translate-x-1/2 w-28 h-24 bg-gradient-to-b from-[#2F6BFF]/60 to-transparent pointer-events-none" 
              />
            </div>
            <CountUpNumber target={540} suffix="+" />
            <p className="text-sm font-semibold text-slate-500 mt-1">Completed Projects</p>
          </div>

        </div>
      </div>

      {/* 2. Banner Image */}
      <div className="w-full h-[400px] relative mt-10 z-10">
         <Image
           src="/images/modern_office_techomax.png" 
           alt="Techomax Office" 
           fill
           sizes="100vw"
           className="w-full h-full object-cover"
         />
         <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            {/* Play Button Overlay */}
            <div className="flex flex-col items-center cursor-pointer group">
               <div className="w-20 h-20 rounded-full border border-white/50 flex items-center justify-center group-hover:border-white group-hover:scale-110 transition-all duration-300">
                  <Play className="text-white w-8 h-8 ml-1" fill="white" />
               </div>
               <svg className="w-32 h-32 absolute animate-[spin_10s_linear_infinite] opacity-70" viewBox="0 0 100 100">
                 <path id="curve" d="M 50 50 m -40 0 a 40 40 0 1 1 80 0 a 40 40 0 1 1 -80 0" fill="transparent" />
                 <text className="text-[11px] uppercase tracking-[4px] fill-white font-bold">
                   <textPath href="#curve">Click here for the office tour • </textPath>
                 </text>
               </svg>
            </div>
         </div>
      </div>

      {/* 3. Mission, Vision, Philosophy Cards */}
      <div className="max-w-[1200px] mx-auto px-6 relative z-0 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Card 1: Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative glass-card rounded-2xl p-8 pt-10 border-b-4 border-blue-600 flex flex-col items-start text-left mt-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(18,59,143,0.1)]"
          >
            {/* Vertical Line going UP into the banner */}
            <div className="absolute -top-12 left-1/2 w-[1px] h-12 bg-slate-800/20" />
            
            {/* Top Tab */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 bg-blue-600 rounded-t-xl flex items-center justify-center z-10">
              <div className="w-2.5 h-2.5 rounded-full border-2 border-white bg-transparent" />
            </div>

            <Target className="text-blue-600 w-12 h-12 mb-6 stroke-[1.5]" />
            <h3 className="text-2xl font-bold text-slate-800 mb-4 font-heading">Our Mission</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              To empower businesses with reliable, scalable, and user-focused technology solutions that improve efficiency, strengthen digital presence, and create lasting business value.
            </p>
          </motion.div>

          {/* Card 2: Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative glass-card rounded-2xl p-8 pt-10 border-b-4 border-[#6EA8FF] flex flex-col items-start text-left mt-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(18,59,143,0.1)]"
          >
            {/* Vertical Line going UP into the banner */}
            <div className="absolute -top-12 left-1/2 w-[1px] h-12 bg-slate-800/20" />
            
            {/* Top Tab */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 bg-[#6EA8FF] rounded-t-xl flex items-center justify-center z-10">
              <div className="w-2.5 h-2.5 rounded-full border-2 border-white bg-transparent" />
            </div>

            <Eye className="text-[#6EA8FF] w-12 h-12 mb-6 stroke-[1.5]" />
            <h3 className="text-2xl font-bold text-slate-800 mb-4 font-heading">Our Vision</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              To become a trusted technology partner for businesses seeking meaningful digital transformation and sustainable growth.
            </p>
          </motion.div>

          {/* Card 3: Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative glass-card rounded-2xl p-8 pt-10 border-b-4 border-[#123B8F] flex flex-col items-start text-left mt-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(18,59,143,0.1)]"
          >
            {/* Vertical Line going UP into the banner */}
            <div className="absolute -top-12 left-1/2 w-[1px] h-12 bg-slate-800/20" />
            
            {/* Top Tab */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 bg-[#123B8F] rounded-t-xl flex items-center justify-center z-10">
              <div className="w-2.5 h-2.5 rounded-full border-2 border-white bg-transparent" />
            </div>

            <Compass className="text-[#123B8F] w-12 h-12 mb-6 stroke-[1.5]" />
            <h3 className="text-2xl font-bold text-slate-800 mb-4 font-heading">Our Philosophy</h3>
            <ul className="text-slate-500 text-sm leading-relaxed space-y-2">
              <li className="flex items-start gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-[#123B8F] mt-1.5 shrink-0" />
                 <span>Customer Focus</span>
              </li>
              <li className="flex items-start gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-[#123B8F] mt-1.5 shrink-0" />
                 <span>Conceptual Upskilling of Our Teams</span>
              </li>
              <li className="flex items-start gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-[#123B8F] mt-1.5 shrink-0" />
                 <span>Adapting Advanced Technology & Tools</span>
              </li>
              <li className="flex items-start gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-[#123B8F] mt-1.5 shrink-0" />
                 <span>Fostering Quality Mindset</span>
              </li>
              <li className="flex items-start gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-[#123B8F] mt-1.5 shrink-0" />
                 <span>Continual Improvement in Processes</span>
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
