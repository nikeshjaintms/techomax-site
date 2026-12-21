"use client";
import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { ServiceBackgroundShape } from '../animations/ServiceShapes';
import {
  FigmaIcon,
  ReactIcon,
  AppleIcon,
  AndroidIcon,
  FlutterIcon,
  PhpIcon,
  LaravelIcon,
  VuejsIcon,
  NodejsIcon,
  AdobeXdIcon,
  AdobeAiIcon,
  AdobePsIcon,
  PlaywrightIcon,
  CypressIcon,
  SeleniumIcon,
  PythonIcon
} from '../icons/TechIcons';

interface FourServiceCategoriesProps {
  onSelectService: (page: 'service-mobile' | 'service-web' | 'service-qa' | 'service-design') => void;
}

interface TechItem {
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

interface ServiceSectionData {
  id: 'service-mobile' | 'service-web' | 'service-design' | 'service-qa';
  eyebrow: string;
  title: string;
  paragraphs: string[];
  checkmarks: string[];
  techs: TechItem[];
  image: string;
  fallbackImage?: string;
  align: 'left' | 'right';
  themeColor: string;
  shapeType: 'dome' | 'cylinder' | 'rings' | 'sphere';
}

const SERVICE_SECTIONS: ServiceSectionData[] = [
  {
    id: 'service-mobile',
    eyebrow: 'OUR SERVICES • CAPABILITIES',
    title: 'Mobile App Development',
    paragraphs: [
      'We build high-impact, engaging mobile applications tailored for B2B, B2E, and consumer platforms across startups and global enterprises.',
      'From native Swift and Kotlin builds to cross-platform Flutter and React Native architectures, our engineers deliver fast, secure apps with intuitive user experiences.'
    ],
    checkmarks: [
      'Completed over 50+ Mobile Applications.',
      'Quality and security is our priority.',
      'Beautiful Designing and native performance.',
      'Enterprise-grade mobile solutions for B2B & startups.'
    ],
    techs: [
      { name: 'Flutter', icon: FlutterIcon },
      { name: 'React Native', icon: ReactIcon },
      { name: 'Apple iOS', icon: AppleIcon },
      { name: 'Android', icon: AndroidIcon },
    ],
    image: '/mobile-app-dev-v3.png',
    fallbackImage: 'https://img.freepik.com/free-vector/mobile-development-concept-illustration_114360-1416.jpg',
    align: 'left',
    themeColor: '#7C3AFF',
    shapeType: 'dome'
  },
  {
    id: 'service-web',
    eyebrow: 'OUR SERVICES • CAPABILITIES',
    title: 'Web Development',
    paragraphs: [
      'Our web engineering teams craft scalable websites, SaaS portals, and custom enterprise platforms built on modern full-stack frameworks.',
      'Whether you need a customer-facing storefront, an internal operational hub, or API-first microservices backing mobile and IoT ecosystems, we engineer for speed and long-term reliability.'
    ],
    checkmarks: [
      'Completed over 100+ Enterprise Web Platforms.',
      'Sub-second Core Web Vitals LCP guaranteed.',
      'Custom ERP, CRM & API backend architectures.',
      'Cloud-native AWS & Vercel global deployment.'
    ],
    techs: [
      { name: 'PHP / HTML5', icon: PhpIcon },
      { name: 'React', icon: ReactIcon },
      { name: 'Laravel', icon: LaravelIcon },
      { name: 'Vue.js', icon: VuejsIcon },
      { name: 'Node.js', icon: NodejsIcon }
    ],
    image: '/web-dev-new.png',
    fallbackImage: 'https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg',
    align: 'right',
    themeColor: '#2F6BFF',
    shapeType: 'cylinder'
  },
  {
    id: 'service-design',
    eyebrow: 'OUR SERVICES • CAPABILITIES',
    title: 'Product Design',
    paragraphs: [
      'Thoughtful product design turns complex software into effortless, intuitive digital experiences that drive adoption and retention.',
      'From discovery research and information architecture to interactive Figma prototypes and reusable design systems, we align every interface with measurable business goals.'
    ],
    checkmarks: [
      '60fps interactive prototypes & user testing.',
      'Atomic Figma design systems & token libraries.',
      'Data-driven UX audits & heatmap conversion.',
      'WCAG 2.1 AA accessibility compliance.'
    ],
    techs: [
      { name: 'Figma', icon: FigmaIcon },
      { name: 'Illustrator', icon: AdobeAiIcon },
      { name: 'Adobe XD', icon: AdobeXdIcon },
      { name: 'Photoshop', icon: AdobePsIcon }
    ],
    image: '/product-design-new.png',
    fallbackImage: 'https://img.freepik.com/free-vector/web-design-concept-illustration_114360-4309.jpg',
    align: 'left',
    themeColor: '#F97316',
    shapeType: 'rings'
  },
  {
    id: 'service-qa',
    eyebrow: 'OUR SERVICES • CAPABILITIES',
    title: 'Quality Assurance',
    paragraphs: [
      'Quality assurance sits at the core of our delivery pipeline. Our dedicated QA engineers enable faster, predictable releases without sacrificing stability or security.',
      'We execute thorough functional, UI, cross-browser, API, performance, and accessibility testing—giving your team transparent real-time reporting and CI/CD confidence.'
    ],
    checkmarks: [
      'Zero production regression release guarantee.',
      '100% automated Playwright & Cypress test suites.',
      'SOC2 & ISO 27001 security compliance audits.',
      '24/7 dedicated embedded QA engineers.'
    ],
    techs: [
      { name: 'Playwright', icon: PlaywrightIcon },
      { name: 'Cypress', icon: CypressIcon },
      { name: 'Selenium', icon: SeleniumIcon },
      { name: 'Python QA', icon: PythonIcon }
    ],
    image: '/qa-new.png',
    fallbackImage: 'https://img.freepik.com/free-vector/quality-assurance-testing-concept-illustration_114360-5231.jpg',
    align: 'right',
    themeColor: '#00C2FF',
    shapeType: 'sphere'
  }
];

export default function FourServiceCategories({ onSelectService }: FourServiceCategoriesProps) {
  return (
    <section className="section-spacing bg-slate-50/60 relative overflow-visible font-sans">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12 space-y-24 md:space-y-32">
        {SERVICE_SECTIONS.map((section, idx) => {
          return (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" as const }}
              style={{ top: `calc(90px + ${idx * 20}px)` }}
              className="lg:sticky z-10 bg-white rounded-[28px] sm:rounded-[40px] border border-slate-100/50 shadow-[0_-15px_40px_rgba(0,0,0,0.06)] group flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-12 p-5 sm:p-6 md:p-8 lg:p-10 mb-12 lg:mb-24 last:mb-0"
            >
              {/* Image Side (ALWAYS LEFT) */}
              <div className="flex-1 w-full order-1 flex items-center justify-center">
                <motion.img 
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                  src={section.image}
                  alt={section.title}
                  onError={(e) => {
                    if (section.fallbackImage && e.currentTarget.src !== section.fallbackImage) {
                      e.currentTarget.src = section.fallbackImage;
                    }
                  }}
                  className="w-full h-auto max-h-[600px] object-contain select-none pointer-events-none mix-blend-darken"
                />
              </div>

              {/* Content Side (ALWAYS RIGHT) */}
              <div className="flex-1 w-full order-2">
                <div className="flex flex-col items-start max-w-[600px]">
                  <motion.span 
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.5, delay: 0.2 }}
                     className="text-5xl md:text-7xl font-black text-slate-100 mb-3 font-heading tracking-tighter select-none"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </motion.span>
                  
                  {/* Eyebrow Pill */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-blue-600 text-xs font-extrabold uppercase tracking-[0.18em] mb-3 border border-blue-600/20">
                    <Sparkles size={14} />
                    <span>{section.eyebrow}</span>
                  </div>

                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-black font-heading text-slate-800 mb-4 leading-tight">
                    {section.title}
                  </h2>
                  
                  <div className="space-y-2 text-slate-500 text-[15px] leading-relaxed mb-5">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 w-full">
                    {section.checkmarks.map((checkText, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 text-[13px] font-semibold text-slate-800"
                      >
                        <CheckCircle2 size={16} className="text-blue-600 flex-shrink-0" />
                        <span>{checkText}</span>
                      </div>
                    ))}
                  </div>

                  {/* TECHNOLOGY STACK & PLATFORMS BAR */}
                  <div className="mb-6 p-4 rounded-2xl bg-slate-100/70 border border-blue-600/20 w-full">
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-800 mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-600" />
                      <span>TECHNOLOGY STACK & PLATFORMS</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      {section.techs.map((tech, tIdx) => {
                        const TechIcon = tech.icon;
                        return (
                          <div
                            key={tIdx}
                            className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-800 border border-blue-600/20 hover:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer hover:-translate-y-0.5"
                          >
                            <div className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-white flex items-center justify-center transition-colors flex-shrink-0">
                              <TechIcon size={18} />
                            </div>
                            <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-white transition-colors">
                              {tech.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => onSelectService(section.id)}
                    className="inline-flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg hover:text-blue-600 transition-colors cursor-pointer group/btn"
                  >
                    <span className="border-b-2 border-transparent group-hover/btn:border-blue-600 pb-0.5 transition-all">VIEW DETAILED SERVICE</span>
                    <ArrowRight size={20} className="group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
