"use client";
import React from 'react';
import { motion } from 'motion/react';

interface ShapeProps {
  color: string;
  type: 'dome' | 'cylinder' | 'rings' | 'sphere';
  className?: string;
}

export function ServiceBackgroundShape({ color, type, className = "" }: ShapeProps) {
  // Normalize color to ensure it has a # prefix
  const hex = color.startsWith('#') ? color : `#${color}`;

  if (type === 'dome') {
    return (
      <div className={`absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none ${className}`}>
         <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-[90%] h-[90%] flex flex-col items-center justify-end pb-10"
         >
           {/* Top small */}
           <div 
             className="absolute bottom-[55%] w-[60%] h-[35%] rounded-[100%] backdrop-blur-sm"
             style={{ background: `linear-gradient(to bottom, ${hex}33, ${hex}11)`, boxShadow: `inset 0 15px 30px ${hex}22, 0 10px 20px rgba(0,0,0,0.02)` }}
           />
           {/* Middle */}
           <div 
             className="absolute bottom-[25%] w-[85%] h-[45%] rounded-[100%] backdrop-blur-sm"
             style={{ background: `linear-gradient(to bottom, ${hex}44, ${hex}15)`, boxShadow: `inset 0 20px 40px ${hex}33, 0 15px 30px rgba(0,0,0,0.03)` }}
           />
           {/* Bottom large */}
           <div 
             className="absolute bottom-[0%] w-[110%] h-[55%] rounded-[100%] backdrop-blur-sm"
             style={{ background: `linear-gradient(to bottom, ${hex}55, ${hex}1A)`, boxShadow: `inset 0 25px 50px ${hex}44, 0 20px 40px rgba(0,0,0,0.05)` }}
           />
         </motion.div>
      </div>
    );
  }

  if (type === 'cylinder') {
    return (
       <div className={`absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none ${className}`}>
         <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-[75%] h-[85%] flex flex-col items-center justify-center"
         >
           {/* Top lid */}
           <div className="absolute top-[15%] w-[100%] h-[25%] rounded-[100%] z-30" style={{ background: `linear-gradient(135deg, ${hex}66, ${hex}22)`, boxShadow: `inset 0 5px 15px ${hex}44` }} />
           {/* Top body */}
           <div className="absolute top-[27.5%] w-[100%] h-[35%] rounded-b-[50%] z-20" style={{ background: `linear-gradient(to bottom, ${hex}44, ${hex}11)` }} />
           
           {/* Bottom lid */}
           <div className="absolute top-[40%] w-[100%] h-[25%] rounded-[100%] z-10 backdrop-blur-md" style={{ background: `linear-gradient(135deg, ${hex}55, ${hex}11)`, boxShadow: `inset 0 5px 15px ${hex}33` }} />
           {/* Bottom body */}
           <div className="absolute top-[52.5%] w-[100%] h-[35%] rounded-b-[50%] z-0" style={{ background: `linear-gradient(to bottom, ${hex}33, ${hex}05)` }} />
         </motion.div>
       </div>
    );
  }

  if (type === 'rings') {
     return (
       <div className={`absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none ${className}`}>
         <motion.div 
            animate={{ rotate: [0, 5, 0], scale: [1, 1.02, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-[90%] aspect-square"
         >
            <div className="absolute inset-[10%] rounded-full border-[40px] border-t-transparent border-l-transparent opacity-80" style={{ borderColor: `${hex}33`, transform: 'rotate(45deg)' }} />
            <div className="absolute inset-[20%] rounded-full border-[30px] border-b-transparent border-r-transparent opacity-60" style={{ borderColor: `${hex}55`, transform: 'rotate(-20deg)' }} />
            <div className="absolute inset-[30%] rounded-full border-[20px] opacity-40" style={{ borderColor: `${hex}77`, transform: 'rotate(10deg)' }} />
         </motion.div>
       </div>
     );
  }

  // sphere
  return (
    <div className={`absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none ${className}`}>
       <motion.div 
          animate={{ scale: [1, 1.05, 1], y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-[80%] aspect-square rounded-full"
          style={{ background: `radial-gradient(circle at 35% 35%, ${hex}66, ${hex}22, transparent 70%)` }}
       />
    </div>
  );
}
