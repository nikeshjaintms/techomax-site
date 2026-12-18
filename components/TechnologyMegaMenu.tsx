"use client";
import React from 'react';
import { motion } from 'framer-motion';

interface TechnologyMegaMenuProps {
  onSelectTechnology: (sectionId?: string) => void;
  onClose: () => void;
  onJoinUs?: () => void;
}

interface TechCategory {
  title: string;
  sectionId: string;
  items: string[];
}

export default function TechnologyMegaMenu({
  onSelectTechnology,
  onClose,
}: TechnologyMegaMenuProps) {
  const handleItemClick = (sectionId: string) => {
    onSelectTechnology(sectionId);
    onClose();
  };

  const mainCategories: TechCategory[] = [
    {
      title: 'Mobile',
      sectionId: 'mobile-development',
      items: ['IOS', 'Android', 'Flutter', 'React Native'],
    },
    {
      title: 'Frontend',
      sectionId: 'frontend-technologies',
      items: ['HTML5', 'CSS3', 'Javascript', 'Vuejs', 'React', 'Next.js', 'Angular'],
    },
    {
      title: 'Backend',
      sectionId: 'backend-technologies',
      items: ['Laravel', 'Codeigniter', 'Node Js', 'Java', 'Python', 'AI & ML', 'MERN Stack'],
    },
    {
      title: 'Database',
      sectionId: 'database-technologies',
      items: ['MySQL', 'Firebase', 'MongoDB', 'PostgreSQL'],
    },
  ];

  const stackedCategories: TechCategory[] = [
    {
      title: 'Cloud Services',
      sectionId: 'cloud-technologies',
      items: ['Google Cloud', 'AWS'],
    },
    {
      title: 'Digital Marketing',
      sectionId: 'digital-marketing',
      items: ['SEO', 'Social Media Marketing'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.25,
        ease: 'easeOut' as const,
        when: 'beforeChildren' as const,
        staggerChildren: 0.04,
      },
    },
    exit: { opacity: 0, y: -10, transition: { duration: 0.18 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  };

  const renderCategory = (cat: TechCategory) => (
    <div key={cat.title} className="flex flex-col">
      <h4
        className="text-[18px] text-white font-serif mb-2.5 leading-snug"
        style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}
      >
        {cat.title}
      </h4>
      <div className="w-full h-px bg-white/25 mb-3.5" />
      <div className="flex flex-col gap-2.5">
        {cat.items.map((item) => (
          <button
            key={item}
            onClick={() => handleItemClick(cat.sectionId)}
            className="text-left text-[13.5px] text-slate-300 font-medium hover:text-white hover:translate-x-1 transition-all duration-200 w-full leading-snug cursor-pointer"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute left-0 right-0 top-full w-full bg-[#0c1e33] border-t border-[#1e344e] shadow-[0_25px_60px_rgba(0,0,0,0.5)] z-50 overflow-hidden"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Content (3 Columns) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-3 border-r border-[#1e344e] flex flex-col justify-between pr-6"
          >
            <div>
              <h3
                className="text-[28px] leading-tight text-white mb-4 font-serif tracking-wide"
                style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}
              >
                Tech
                <br />
                Ecosystem
              </h3>
              <p className="text-[13.5px] text-slate-400 leading-relaxed font-medium">
                Our versatile stack of modern, enterprise-ready technologies chosen to build scalable, high-performance solutions.
              </p>
            </div>
          </motion.div>

          {/* Right Side Grid (9 Columns total, single compact row on desktop) */}
          <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 lg:gap-7 pl-2 content-start">
            {mainCategories.map((cat) => (
              <motion.div key={cat.title} variants={itemVariants}>
                {renderCategory(cat)}
              </motion.div>
            ))}

            <motion.div variants={itemVariants} className="flex flex-col gap-6">
              {stackedCategories.map((cat) => renderCategory(cat))}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
