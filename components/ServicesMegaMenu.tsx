"use client";
import React from 'react';
import { motion } from 'framer-motion';

export type MegaMenuServicePage =
  | 'services'
  | 'service-mobile'
  | 'service-web'
  | 'service-qa'
  | 'service-design'
  | 'service-ai'
  | 'service-cloud'
  | 'service-dt'
  | 'service-marketing';

interface ServicesMegaMenuProps {
  onSelectService: (page: MegaMenuServicePage) => void;
  onClose: () => void;
  onConsultation?: () => void;
}

export default function ServicesMegaMenu({
  onSelectService,
  onClose,
}: ServicesMegaMenuProps) {
  const handleItemClick = (page: MegaMenuServicePage) => {
    onSelectService(page);
    onClose();
  };

  const categories: {
    title: string;
    sectionId: MegaMenuServicePage;
    items: string[];
  }[] = [
    {
      title: 'CRM & ERP Systems',
      sectionId: 'service-dt',
      items: [
        'Custom CRM Development',
        'Enterprise ERP Systems',
        'Inventory & Production Systems',
        'Workflow & Billing Automation',
        'Third-Party & Legacy Integration',
      ],
    },
    {
      title: 'Web & Web App Development',
      sectionId: 'service-web',
      items: [
        'Web App Development',
        'Custom Web Development',
        'Content Management System (CMS)',
        'Enterprise Portals & SaaS',
        'Frontend Development',
        'Backend & APIs',
      ],
    },
    {
      title: 'Mobile App Development',
      sectionId: 'service-mobile',
      items: ['iOS', 'Android', 'Hybrid', 'Cross Platform', 'Progressive Web App (PWA)'],
    },
    {
      title: 'UI/UX & Product Design',
      sectionId: 'service-design',
      items: [
        'User Research & Wireframing',
        'UI/UX Design & Prototyping',
        'Figma Design Systems',
        'Web & Mobile App Redesign',
        'Product Design',
      ],
    },
    {
      title: 'eCommerce Development',
      sectionId: 'service-web',
      items: ['Shopify Development', 'WordPress', 'Webflow', 'WooCommerce', 'Custom eCommerce', 'B2B/B2C Marketplaces'],
    },
    {
      title: 'AI & ML Development',
      sectionId: 'service-ai',
      items: ['AI Agent Development', 'AI Integration', 'Generative AI', 'LLM Integration', 'Agentic AI'],
    },
    {
      title: 'Digital Marketing',
      sectionId: 'service-marketing',
      items: [
        'Search Engine Optimization (SEO)',
        'Social Media Marketing (SMM)',
        'PPC & Google Performance Ads',
        'Content Marketing & CRO',
        'Brand Growth & Analytics',
      ],
    },
    {
      title: 'Cloud Technologies',
      sectionId: 'service-cloud',
      items: ['Google Cloud', 'AWS', 'Azure', 'Cloud Migration', 'DevOps & CI/CD'],
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: 'easeOut' as const,
        when: 'beforeChildren' as const,
        staggerChildren: 0.04,
      },
    },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute left-0 right-0 top-full w-full max-h-[calc(100vh-92px)] overflow-y-auto bg-[#0c1e33] border-t border-[#1e344e] shadow-[0_25px_60px_rgba(0,0,0,0.5)] z-50"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Content (3 Columns) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-3 px-4 border-r border-[#1e344e] flex flex-col justify-between h-full pr-8"
          >
            <div>
              <h3
                className="text-[32px] leading-tight text-white mb-6 font-serif tracking-wide"
                style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}
              >
                Our Core
                <br />
                Services
                <br />
                Offering
              </h3>
              <p className="text-[14px] text-slate-400 leading-relaxed font-medium">
                Comprehensive digital engineering services covering enterprise CRM &amp; ERP systems, custom web and mobile apps, UI/UX design, AI solutions, digital marketing, and cloud architectures.
              </p>
            </div>
          </motion.div>

          {/* Right Side Grid (9 Columns total: 4 columns x 2 balanced rows on desktop) */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-8 px-4 lg:px-6 content-start">
            {categories.map((cat) => (
              <motion.div key={cat.title} variants={itemVariants} className="flex flex-col">
                <h4
                  className="text-[19px] text-white font-serif mb-3.5 min-h-[48px] flex items-end leading-snug"
                  style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}
                >
                  {cat.title}
                </h4>
                <div className="w-full h-px bg-white/30 mb-4"></div>
                <div className="flex flex-col gap-3">
                  {cat.items.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleItemClick(cat.sectionId)}
                      className="text-left text-[13.5px] text-slate-300 font-medium hover:text-white hover:translate-x-1 transition-all duration-300 w-full leading-snug cursor-pointer"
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
