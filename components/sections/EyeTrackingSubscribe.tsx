"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";

export default function EyeTrackingSubscribe() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const leftEyeRef = useRef<HTMLDivElement>(null);
  const rightEyeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Function to calculate pupil transformation
  const getPupilTransform = (eyeRef: React.RefObject<HTMLDivElement | null>) => {
    if (!eyeRef.current) return "translate(0px, 0px)";
    
    // If the input is focused, the eyes should look down at the input field
    if (isFocused) {
      return "translate(0px, 8px) scale(0.9)";
    }

    const rect = eyeRef.current.getBoundingClientRect();
    const eyeCenterX = rect.left + rect.width / 2;
    const eyeCenterY = rect.top + rect.height / 2;
    
    const angle = Math.atan2(mousePos.y - eyeCenterY, mousePos.x - eyeCenterX);
    
    // Max distance pupil can move
    const maxDistance = 8;
    const distance = Math.min(
      Math.hypot(mousePos.x - eyeCenterX, mousePos.y - eyeCenterY) / 25,
      maxDistance 
    );

    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    
    return `translate(${tx}px, ${ty}px)`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail("");
    }
  };

  return (
    <section className="section-spacing bg-white relative overflow-hidden flex justify-center px-4 border-t border-blue-600/10">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#60A5FA]/10 rounded-full blur-3xl pointer-events-none" />
      
      <motion.div 
        ref={containerRef}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full max-w-md bg-white rounded-[32px] p-8 sm:p-10 shadow-[0_20px_60px_rgba(18,59,143,0.08)] relative z-10 border border-blue-600/15"
      >
        <div className="flex justify-center mb-8 relative">
           {/* Character/Face */}
           <div className="relative w-28 h-28 bg-gradient-to-br from-[#2563EB] to-[#2F6BFF] rounded-full flex items-center justify-center shadow-xl shadow-[#2F6BFF]/20">
             
             {/* Character Ears */}
             <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-6 bg-[#1e4eb8] rounded-l-full -z-10" />
             <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-6 bg-[#1e4eb8] rounded-r-full -z-10" />

             {/* Eyes Container */}
             <div className="flex gap-3 mb-2">
                {/* Left Eye */}
                <div ref={leftEyeRef} className="w-8 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-inner relative border-2 border-white">
                   <div 
                     className="w-3.5 h-3.5 bg-slate-800 rounded-full transition-transform duration-[50ms] ease-linear" 
                     style={{ transform: getPupilTransform(leftEyeRef) }}
                   >
                     {/* Eye reflection highlight */}
                     <div className="absolute top-0.5 right-0.5 w-1 h-1 bg-white rounded-full opacity-80" />
                   </div>
                </div>
                
                {/* Right Eye */}
                <div ref={rightEyeRef} className="w-8 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-inner relative border-2 border-white">
                   <div 
                     className="w-3.5 h-3.5 bg-slate-800 rounded-full transition-transform duration-[50ms] ease-linear" 
                     style={{ transform: getPupilTransform(rightEyeRef) }}
                   >
                     {/* Eye reflection highlight */}
                     <div className="absolute top-0.5 right-0.5 w-1 h-1 bg-white rounded-full opacity-80" />
                   </div>
                </div>
             </div>

             {/* Cute small mouth */}
             <div className="absolute bottom-6 w-4 h-2 border-b-2 border-white rounded-b-full opacity-80 transition-all duration-300"
                  style={{ height: isFocused ? '6px' : '2px', width: isFocused ? '10px' : '16px', borderRadius: isFocused ? '50%' : '0 0 100px 100px', backgroundColor: isFocused ? 'rgba(255,255,255,0.2)' : 'transparent' }}
             />
           </div>
        </div>

        <div className="text-center mb-8">
          <h3 className="text-2xl font-black text-slate-800 mb-3 font-heading tracking-tight">Don't miss out!</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Subscribe to our newsletter for the latest tech updates and engineering insights.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative mt-2">
          <input 
            type="email" 
            placeholder="Enter your email" 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="w-full px-5 py-4 bg-[#f4f5f7] rounded-xl outline-none focus:ring-2 focus:ring-[#2F6BFF]/30 border border-transparent focus:border-blue-600 transition-all text-slate-800 text-sm font-medium pr-[120px]"
          />
          <button 
            type="submit"
            className="absolute right-1.5 top-1.5 bottom-1.5 bg-blue-600 text-white px-5 rounded-lg font-bold text-sm hover:bg-[#1f5ad6] transition-all shadow-md active:scale-95"
          >
            {subscribed ? "Joined!" : "Subscribe"}
          </button>
        </form>
      </motion.div>
    </section>
  );
}
