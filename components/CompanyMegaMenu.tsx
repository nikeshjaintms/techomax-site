"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Info, Users, Briefcase, Award, Phone, GraduationCap } from 'lucide-react';

interface CompanyMegaMenuProps {
  onSelectPage: (page: string) => void;
  onClose: () => void;
}

export default function CompanyMegaMenu({
  onSelectPage,
  onClose,
}: CompanyMegaMenuProps) {
  
  const handleItemClick = (page: string) => {
    onSelectPage(page);
    onClose();
  };

  const companyPages = [
    {
      title: 'About Us',
      description: 'Learn about our mission, vision, and core values.',
      page: '/about',
      icon: <Info className="w-5 h-5 text-blue-400 group-hover/item:text-white transition-colors" />
    },
    {
      title: 'Our Process',
      description: 'How we deliver successful projects from end to end.',
      page: '/process',
      icon: <Users className="w-5 h-5 text-blue-400 group-hover/item:text-white transition-colors" />
    },
    {
      title: 'Careers',
      description: 'Join our team of elite engineers and designers.',
      page: '/career',
      icon: <Briefcase className="w-5 h-5 text-blue-400 group-hover/item:text-white transition-colors" />
    },
    {
      title: 'MOU',
      description: 'Our academic partnerships with leading universities.',
      page: '/mou',
      icon: <GraduationCap className="w-5 h-5 text-blue-400 group-hover/item:text-white transition-colors" />
    },
    {
      title: 'Contact Us',
      description: 'Get in touch with our experts to discuss your project.',
      page: '/contact',
      icon: <Phone className="w-5 h-5 text-blue-400 group-hover/item:text-white transition-colors" />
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
                Our<br/>Company
              </h3>
              <p className="text-[14px] text-slate-400 leading-relaxed font-medium">
                With years of experience delivering enterprise solutions, Techomax is your trusted digital transformation partner.
              </p>
            </div>
          </motion.div>

          {/* Right Side Grid (9 Columns total) */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-12 px-8 content-start">
             {companyPages.map((item, index) => (
                <motion.button
                  key={item.title}
                  variants={itemVariants}
                  onClick={() => handleItemClick(item.page)}
                  className="group/item flex flex-col items-start text-left hover:-translate-y-1 transition-transform"
                >
                  <div className="mb-4">
                     {item.icon}
                  </div>
                  <span className={`text-[18px] text-white font-serif mb-2 group-hover/item:text-blue-400 transition-colors`} style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
                    {item.title}
                  </span>
                  <div className="w-8 h-px bg-white/30 mb-3 group-hover/item:w-12 group-hover/item:bg-blue-400 transition-all"></div>
                  <span className="text-[13px] text-slate-400 leading-relaxed">
                    {item.description}
                  </span>
                </motion.button>
             ))}
          </div>

        </div>
      </div>
    </motion.div>
  );
}
