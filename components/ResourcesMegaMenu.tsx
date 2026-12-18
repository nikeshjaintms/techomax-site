"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '@/data/portfolio';

interface ResourcesMegaMenuProps {
  onSelectPage: (page: string) => void;
  onClose: () => void;
}

export default function ResourcesMegaMenu({
  onSelectPage,
  onClose,
}: ResourcesMegaMenuProps) {
  
  const handleItemClick = (page: string) => {
    onSelectPage(page);
    onClose();
  };

  const menuLinks = [
    { title: 'Case Studies', page: '/case-studies' },
    { title: 'Insights & Articles', page: '/resources' },
    { title: 'FAQs', page: '/faqs' }
  ];

  const featuredProjects = PORTFOLIO_ITEMS.slice(0, 3).map((project) => ({
    title: project.title,
    image: project.image,
    page: `/case-studies/${project.id}`,
  }));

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
                Knowledge<br/>Base
              </h3>
              <p className="text-[14px] text-slate-400 leading-relaxed font-medium">
                Explore our latest insights, comprehensive case studies, and technical resources to fuel your digital growth.
              </p>
            </div>
          </motion.div>

          {/* Right Side Grid (9 Columns total) */}
          <div className="lg:col-span-9 grid grid-cols-1 lg:grid-cols-12 gap-12 px-8 content-start">
            
            {/* Quick Links (4 cols) */}
            <motion.div variants={itemVariants} className="lg:col-span-4 flex flex-col">
               <h4 className="text-[20px] text-white font-serif mb-4" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>Explore Resources</h4>
               <div className="w-full h-px bg-white/30 mb-6"></div>
               <div className="flex flex-col gap-4">
                  {menuLinks.map((link) => (
                    <button
                      key={link.title}
                      onClick={() => handleItemClick(link.page)}
                      className="text-left text-[15px] text-slate-300 font-medium hover:text-white hover:translate-x-1 transition-all duration-300 w-full leading-snug cursor-pointer"
                    >
                      {link.title}
                    </button>
                  ))}
               </div>
            </motion.div>

            {/* Featured Articles (8 cols) */}
            <motion.div variants={itemVariants} className="lg:col-span-8 flex flex-col">
               <h4 className="text-[20px] text-white font-serif mb-4" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>Featured Insights</h4>
               <div className="w-full h-px bg-white/30 mb-6"></div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {featuredProjects.map((project, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleItemClick(project.page)}
                      className="flex items-center gap-4 text-left group hover:bg-[#132a47] p-3 rounded-lg transition-colors -ml-3 cursor-pointer"
                    >
                      <div className="w-[60px] h-[60px] rounded overflow-hidden shrink-0 bg-[#1e344e]">
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                        />
                      </div>
                      <span className="text-[13px] font-medium text-slate-300 group-hover:text-white line-clamp-3 leading-snug transition-colors">
                        {project.title}
                      </span>
                    </button>
                  ))}
               </div>
            </motion.div>

          </div>

        </div>
      </div>
    </motion.div>
  );
}
