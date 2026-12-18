"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '@/data/industries';

interface IndustriesMegaMenuProps {
  onSelectIndustry: (page: string) => void;
  onClose: () => void;
}

export default function IndustriesMegaMenu({
  onSelectIndustry,
  onClose,
}: IndustriesMegaMenuProps) {
  
  const handleItemClick = (path: string) => {
    onSelectIndustry(path);
    onClose();
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut" as const,
        when: "beforeChildren" as const,
        staggerChildren: 0.05
      }
    },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute left-0 right-0 top-full w-full bg-[#0c1e33] border-t border-[#1e344e] shadow-[0_25px_60px_rgba(0,0,0,0.5)] z-50 overflow-hidden"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch min-h-[400px]">
          
          {/* Left Content (3 Columns) */}
          <motion.div variants={itemVariants} className="lg:col-span-3 px-4 border-r border-[#1e344e] flex flex-col justify-between h-full pr-8">
            <div>
              <h3 className="text-[32px] leading-tight text-white mb-6 font-serif tracking-wide" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
                Industries<br/>We Serve
              </h3>
              <p className="text-[14px] text-slate-400 leading-relaxed font-medium">
                We build specialized, highly secure, and compliant digital solutions tailored to the unique challenges of your industry.
              </p>
            </div>
            
            <div className="mt-8 flex justify-between items-end text-[#444]">
              <button
                 onClick={() => handleItemClick('/industries')}
                 className="text-white font-bold flex items-center gap-2 hover:gap-3 transition-all w-max text-sm"
              >
                 View All <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>

          {/* Right Side: Grid of Industries (9 Columns) */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-8 px-8 content-start">
             {INDUSTRIES.map((industry) => (
                <motion.button
                  key={industry.id}
                  variants={itemVariants}
                  onClick={() => handleItemClick(`/industries/${industry.slug}`)}
                  className="text-left group/item flex flex-col items-start hover:-translate-y-1 transition-transform"
                >
                  <span className={`text-[15px] text-white font-serif mb-2 group-hover/item:text-blue-400 transition-colors`} style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
                    {industry.title}
                  </span>
                  <div className="w-8 h-px bg-white/30 mb-3 group-hover/item:w-12 group-hover/item:bg-blue-400 transition-all"></div>
                  <span className="text-[13px] text-slate-400 leading-relaxed line-clamp-2">
                    {industry.shortDescription}
                  </span>
                </motion.button>
             ))}
          </div>

        </div>
      </div>
    </motion.div>
  );
}
