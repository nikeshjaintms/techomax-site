"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Sparkles,
  Award,
  Zap,
  Cloud
} from 'lucide-react';
import {
  FigmaIcon,
  ReactIcon,
  AppleIcon,
  PlaywrightIcon
} from '../icons/TechIcons';

export interface ServicesInteractiveCardProps {
  onSelectService?: (page: 'service-mobile' | 'service-web' | 'service-qa' | 'service-design') => void;
  onContactUs?: () => void;
}

interface ServiceCategory {
  id: 'mobile' | 'web' | 'qa' | 'design';
  title: string;
  subtitle: string;
  page: 'service-mobile' | 'service-web' | 'service-qa' | 'service-design';
  icon: React.ComponentType<{ size?: number; className?: string }>;
  coreServicesTitle: string;
  coreServices: string[];
  specializedTitle: string;
  specializedServices: string[];
  cloudTitle: string;
  cloudServices: string[];
}

const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'mobile',
    title: 'Mobile App',
    subtitle: 'iOS, Android & Hybrid',
    page: 'service-mobile',
    icon: AppleIcon,
    coreServicesTitle: 'Mobile App',
    coreServices: [
      'IOS',
      'Android',
      'Hybrid',
      'Cross Platform',
      'Progressive Web App (PWA)',
    ],
    specializedTitle: 'App Store & Deployment',
    specializedServices: [
      'App Store Optimization & Approval',
      'Google Play Store Publishing',
    ],
    cloudTitle: 'Mobile Architecture',
    cloudServices: [
      'Offline-First Sync & Security',
      'Realtime Push & Notifications',
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Ecommerce, CMS & CRM',
    page: 'service-web',
    icon: ReactIcon,
    coreServicesTitle: 'Web Development',
    coreServices: [
      'Ecommerce',
      'Content Management System(CMS)',
      'Customer Relationship Management(CRM)',
      'Enterprise Resource Planning(ERP)',
      'API & Backend',
      'Custom Software Development',
    ],
    specializedTitle: 'Enterprise Integration',
    specializedServices: [
      '100/100 Core Web Vitals SLA',
      'Headless Architecture & CDN',
    ],
    cloudTitle: 'Cloud Hosting',
    cloudServices: [
      'AWS & Vercel Global Deployment',
      'SOC2 & GDPR Security Audit',
    ],
  },
  {
    id: 'qa',
    title: 'Quality Assurance',
    subtitle: 'Web, Mobile & API Testing',
    page: 'service-qa',
    icon: PlaywrightIcon,
    coreServicesTitle: 'Quality Assurance',
    coreServices: [
      'Web Testing Automation',
      'Mobile App Testing',
      'Performance Testing',
      'API Testing',
      'Manual Testing',
    ],
    specializedTitle: 'CI/CD Test Automation',
    specializedServices: [
      'GitHub Actions CI/CD Quality Gate',
      'Zero-Regression Release Audit',
    ],
    cloudTitle: 'Dedicated Teams',
    cloudServices: [
      '24/7 Embedded QA Engineers',
      'Performance Load Simulation',
    ],
  },
  {
    id: 'design',
    title: 'Product Design',
    subtitle: 'UI/UX & Web Design',
    page: 'service-design',
    icon: FigmaIcon,
    coreServicesTitle: 'Product Design',
    coreServices: [
      'UI/UX Design',
      'Web Design',
    ],
    specializedTitle: 'Design Systems & Tokens',
    specializedServices: [
      'Atomic Figma Token Libraries',
      '60fps Interactive Prototyping',
    ],
    cloudTitle: 'Conversion & UX',
    cloudServices: [
      'WCAG 2.1 AA Accessibility',
      'Data-Driven UX Audit & Heatmaps',
    ],
  },
];

export default function ServicesInteractiveCard({
  onSelectService,
  onContactUs
}: ServicesInteractiveCardProps) {
  const [activeTab, setActiveTab] = useState<ServiceCategory>(SERVICE_CATEGORIES[0]);

  return (
    <section className="section-spacing px-4 sm:px-6 lg:px-12 bg-white relative overflow-hidden font-sans">
      
      <div className="max-w-[1380px] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-blue-600 text-xs font-bold uppercase tracking-[0.18em] mb-4">
            <Sparkles size={14} />
            <span>INTERACTIVE SERVICES ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-slate-800 tracking-tight leading-tight">
            Explore Techomax <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-800 via-[#2F6BFF] to-[#3CCBFF]">Capabilities</span>
          </h2>
          <p className="text-[#4A5E75] text-base md:text-lg mt-3">
            Select an engineering practice below to explore our exact core services and capabilities.
          </p>
        </div>

        {/* Techomax Color Combination (#081C46 & #2F6BFF on soft slate-blue container) */}
        <div className="bg-slate-100 rounded-[36px] p-6 sm:p-8 md:p-10 lg:p-12 shadow-[0_20px_60px_rgba(8,28,70,0.06)] border border-blue-600/25 relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-stretch">
            
            {/* COLUMN 1: FIRST SECTION - ONLY SECTION WITH ICONS (3 cols) */}
            <div className="lg:col-span-3 flex flex-col justify-between space-y-2">
              <div className="space-y-2.5">
                {SERVICE_CATEGORIES.map((category) => {
                  const Icon = category.icon;
                  const isSelected = activeTab.id === category.id;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveTab(category)}
                      className={`w-full text-left flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-white shadow-[0_10px_30px_rgba(8,28,70,0.1)] text-slate-800 font-bold translate-x-1'
                          : 'text-[#3A506B] hover:text-slate-800 hover:bg-white/60 font-semibold'
                      }`}
                    >
                      {/* Circle Badge Icon with Real Tech Brand Logo in First Section */}
                      <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                          isSelected
                            ? 'bg-white shadow-md border border-blue-600/30 scale-105'
                            : 'bg-white/80 border border-blue-600/15'
                        }`}
                      >
                        <Icon size={22} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-base md:text-[16px] leading-tight truncate">{category.title}</div>
                        <div className="text-[12px] text-[#5B738B] font-normal truncate mt-0.5">{category.subtitle}</div>
                      </div>
                      {isSelected && (
                        <div className="w-1.5 h-7 rounded-full bg-blue-600 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Bottom badge */}
              <div className="hidden lg:flex items-center gap-2.5 p-4 rounded-2xl bg-white/80 border border-blue-600/20 mt-4 text-xs text-slate-800 font-semibold">
                <Award size={18} className="text-blue-600 flex-shrink-0" />
                <span>100% IP & Source Code Ownership</span>
              </div>
            </div>

            {/* COLUMN 2: Core Services White Card with SLANTED RIGHT EDGE (5 cols) */}
            <div className="lg:col-span-5 bg-white rounded-[28px] p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(8,28,70,0.08)] border border-blue-600/20 flex flex-col justify-between relative overflow-hidden lg:[clip-path:polygon(0%_0%,_100%_0%,_93%_100%,_0%_100%)] transition-all duration-300">
              
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100 pr-4 sm:pr-8">
                  <h3 className="text-lg md:text-xl font-extrabold text-slate-800 flex items-center gap-2.5">
                    <span>{activeTab.coreServicesTitle}</span>
                  </h3>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-blue-600">
                    Core Services
                  </span>
                </div>

                {/* Core Services List */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.id + "-core"}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3.5"
                  >
                    {activeTab.coreServices.map((serviceName, index) => (
                      <div
                        key={index}
                        className="p-3.5 sm:p-4 rounded-xl bg-slate-50/70 hover:bg-slate-100/70 transition-all duration-200 group border border-slate-100 hover:border-blue-600/30 hover:shadow-sm"
                      >
                        <div className="flex items-center gap-3.5">
                          {/* UNIQUE ENGINEERING DIAMOND-CHEVRON BADGE - NEVER turns white on hover! */}
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#EEF4FF] to-[#E2EEFF] group-hover:bg-[#D4E6FF] border border-blue-600/30 group-hover:border-blue-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-all duration-200 shadow-sm">
                            <div className="w-2 h-2 rotate-45 border-t-2 border-r-2 border-blue-600 group-hover:border-slate-800 transition-all" />
                          </div>

                          <h4 className="text-sm md:text-[16px] font-extrabold text-slate-800 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-200 leading-tight">
                            {serviceName}
                          </h4>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* pr-8 sm:pr-12 so 'SOC2 & ISO Certified' NEVER gets cut by slanted right edge */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between pr-8 sm:pr-12 text-xs text-[#5B738B]">
                <span>Pre-vetted Senior Engineers</span>
                <span className="font-bold text-blue-600">SOC2 & ISO Certified</span>
              </div>

            </div>

            {/* COLUMN 3: Specialized Solutions & Cloud with SLANTED LEFT EDGE (4 cols) */}
            <div className="lg:col-span-4 bg-white rounded-[28px] p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(8,28,70,0.08)] border border-blue-600/20 flex flex-col justify-between relative overflow-hidden lg:[clip-path:polygon(7%_0%,_100%_0%,_100%_100%,_0%_100%)] transition-all duration-300">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id + "-spec"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6 pl-1 sm:pl-3"
                >
                  {/* Specialized Solutions Section */}
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Zap size={15} className="text-blue-600" />
                      <span>{activeTab.specializedTitle}</span>
                    </h4>
                    <ul className="space-y-2.5">
                      {activeTab.specializedServices.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-3 text-xs md:text-sm font-semibold text-[#1E293B] bg-[#F8FAF9] hover:bg-slate-100/50 px-3.5 py-2.5 rounded-xl border border-slate-200/80 hover:border-blue-600/25 transition-all group/item"
                        >
                          {/* Rotated diamond dot indicator - NEVER turns white! */}
                          <div className="w-5 h-5 rounded-md bg-blue-600/15 group-hover/item:bg-blue-600/25 flex items-center justify-center flex-shrink-0 transition-all">
                            <div className="w-1.5 h-1.5 rotate-45 bg-blue-600 group-hover/item:bg-slate-800 transition-colors" />
                          </div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Cloud Services Section */}
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Cloud size={15} className="text-blue-600" />
                      <span>{activeTab.cloudTitle}</span>
                    </h4>
                    <ul className="space-y-2.5">
                      {activeTab.cloudServices.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-3 text-xs md:text-sm font-semibold text-[#1E293B] bg-slate-100/60 hover:bg-slate-100 px-3.5 py-2.5 rounded-xl border border-blue-600/25 transition-all group/item"
                        >
                          {/* Rotated diamond dot indicator - NEVER turns white! */}
                          <div className="w-5 h-5 rounded-md bg-blue-600/15 group-hover/item:bg-blue-600/25 flex items-center justify-center flex-shrink-0 transition-all">
                            <div className="w-1.5 h-1.5 rotate-45 bg-blue-600 group-hover/item:bg-slate-800 transition-colors" />
                          </div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Interactive Action Button */}
              <div className="mt-8 pt-4 border-t border-slate-100 pl-1 sm:pl-3">
                <button
                  onClick={() => {
                    if (onSelectService) {
                      onSelectService(activeTab.page);
                    }
                  }}
                  className="w-full py-4 px-6 rounded-2xl bg-slate-800 hover:bg-blue-600 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(8,28,70,0.25)] transition-all cursor-pointer group"
                >
                  <span>Explore {activeTab.title} Full Page</span>
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
