"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Sparkle, Sliders, Image as ImageIcon, Database, Code, Video, User, PenTool, Shield } from "lucide-react";

// For icon resolution from string names
const iconMap: Record<string, any> = {
  Sliders, Image: ImageIcon, Database, Code, Video, User, PenTool, Shield, Sparkle
};

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface AiServiceFeaturesCarouselProps {
  features: Feature[];
  serviceTitle: string;
  isAdaptive: boolean;
}

export default function AiServiceFeaturesCarousel({
  features,
  serviceTitle,
  isAdaptive
}: AiServiceFeaturesCarouselProps) {
  const [width, setWidth] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  const progress = useTransform(x, (currentX) => {
    if (width === 0) return "0%";
    const p = (Math.abs(currentX) / width) * 100;
    return `${Math.min(Math.max(p, 0), 100)}%`;
  });

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
    const handleResize = () => {
      if (carouselRef.current) {
        setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="bg-[#161616] py-24 border-t border-white/5 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-12">
        <h2 className="text-3xl lg:text-4xl font-serif text-white max-w-2xl" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
          Our {serviceTitle} Services
        </h2>
      </div>

      <div className="pl-6 lg:pl-12 w-full max-w-[1400px] mx-auto">
        <motion.div ref={carouselRef} className="cursor-grab active:cursor-grabbing overflow-hidden">
          <motion.div
            drag="x"
            style={{ x }}
            dragConstraints={{ right: 0, left: -width }}
            whileTap={{ cursor: "grabbing" }}
            className="flex gap-6 pb-8 pr-12"
          >
            {features.map((feature, i) => {
              const Icon = iconMap[feature.icon] || Sparkle;
              
              if (isAdaptive) {
                // Dark cards with neon borders for Adaptive AI
                return (
                  <motion.div 
                    key={i} 
                    className="min-w-[270px] max-w-[270px] sm:min-w-[320px] sm:max-w-[320px] bg-[#1a1a1a] border-l-2 border-l-blue-500 p-6 sm:p-8 hover:bg-[#222] transition-colors group flex flex-col"
                  >
                    <div className="w-10 h-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                      <Icon size={32} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4 leading-tight">{feature.title}</h3>
                    <p className="text-slate-400 leading-relaxed text-sm">{feature.description}</p>
                  </motion.div>
                );
              } else {
                // Light colorful cards for Gen AI
                const colors = [
                  "bg-blue-50 border-blue-200",
                  "bg-orange-50 border-orange-200",
                  "bg-teal-50 border-teal-200",
                  "bg-purple-50 border-purple-200",
                  "bg-pink-50 border-pink-200",
                  "bg-green-50 border-green-200",
                  "bg-indigo-50 border-indigo-200",
                  "bg-yellow-50 border-yellow-200"
                ];
                const colorClass = colors[i % colors.length];
                
                return (
                  <motion.div 
                    key={i} 
                    className={`min-w-[270px] max-w-[270px] sm:min-w-[320px] sm:max-w-[320px] ${colorClass} border p-6 sm:p-8 hover:shadow-lg transition-all group flex flex-col`}
                  >
                    <h3 className="text-xl font-bold text-slate-900 mb-4 leading-tight">{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-sm flex-1">{feature.description}</p>
                  </motion.div>
                );
              }
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* Progress Bar */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mt-4 flex justify-start">
        <div className="w-full max-w-sm h-1 bg-white/10 rounded-full overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#0B3A82] rounded-full"
            style={{ width: progress }}
          />
        </div>
      </div>
    </section>
  );
}
