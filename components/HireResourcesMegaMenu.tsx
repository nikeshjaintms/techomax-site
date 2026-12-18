"use client";
import React from 'react';
import { motion } from 'framer-motion';

interface HireResourcesMegaMenuProps {
  onSelectResource: (page: string) => void;
  onClose: () => void;
}

export default function HireResourcesMegaMenu({
  onSelectResource,
  onClose,
}: HireResourcesMegaMenuProps) {
  
  const handleItemClick = (page: string) => {
    onSelectResource(page);
    onClose();
  };

  const categories = [
    {
      title: 'App Developers',
      items: [
        'Hire Android Developers',
        'Hire iOS Developers',
        'Hire Flutter Developers',
        'Hire React Native Developers',
        'Hire Swift Developers',
        'Hire Kotlin Developers'
      ]
    },
    {
      title: 'Frontend Developers',
      items: [
        'Hire ReactJS Developers',
        'Hire VueJS Developers',
        'Hire Angular Developers',
        'Hire NextJS Developers',
        'Hire HTML5 Developers',
        'Hire UI/UX Designers'
      ]
    },
    {
      title: 'Backend Developers',
      items: [
        'Hire Node.js Developers',
        'Hire Python Developers',
        'Hire Java Developers',
        'Hire .NET Developers',
        'Hire PHP Developers',
        'Hire Laravel Developers'
      ]
    },
    {
      title: 'eCommerce Developers',
      items: [
        'Hire Shopify Developers',
        'Hire Magento Developers',
        'Hire WooCommerce Developers',
        'Hire BigCommerce Developers',
        'Hire Custom eCommerce Developers'
      ]
    }
  ];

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
                Hire Dedicated<br/>Developers
              </h3>
              <p className="text-[14px] text-slate-400 leading-relaxed font-medium">
                Augment your team with elite software engineers, vetted for technical excellence and cultural fit.
              </p>
            </div>
          </motion.div>

          {/* Right Side Grid (9 Columns total) */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-8 content-start">
            {categories.map((cat, index) => (
              <motion.div key={cat.title} variants={itemVariants} className="flex flex-col">
                <h4 className="text-[20px] text-white font-serif mb-4 min-h-[56px] flex items-end leading-snug" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>{cat.title}</h4>
                <div className="w-full h-px bg-white/30 mb-6"></div>
                <div className="flex flex-col gap-4">
                  {cat.items.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleItemClick(`/hire/${item.toLowerCase().replace(/\s+/g, '-')}`)}
                      className="text-left text-[14px] text-slate-300 font-medium hover:text-white hover:translate-x-1 transition-all duration-300 w-full leading-snug cursor-pointer"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </motion.div>
  );
}
