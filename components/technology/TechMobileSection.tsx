"use client";
import React from 'react';
import { motion } from 'motion/react';
import { Smartphone } from 'lucide-react';
import { AppleIcon, AndroidIcon, FlutterIcon, ReactIcon } from '../icons/TechIcons';
import TechInteractiveFlipCard from './TechInteractiveFlipCard';
import TechCardGridSlider from './TechCardGridSlider';

export default function TechMobileSection() {
  const mobileTechs = [
    {
      name: 'iOS',
      subtitle: 'Apple Native Ecosystem',
      icon: AppleIcon,
      badge: 'Apple HIG Native',
      seoContent:
        'Build high-conversion native Swift and SwiftUI iOS applications tailored for Apple’s premium global ecosystem with Metal GPU acceleration and enterprise security.',
      highlights: [
        '60 FPS SwiftUI & Metal GPU rendering',
        'Apple HIG design & biometric security',
        'iPhone, iPad, Watch & Vision Pro ready'
      ],
      metrics: '100% Native iOS Performance'
    },
    {
      name: 'Android',
      subtitle: 'Google Android Platform',
      icon: AndroidIcon,
      badge: 'Kotlin Certified',
      seoContent:
        'Engineer scalable Kotlin and Java native Android apps optimized across thousands of device viewports, sensor APIs, and OEM configurations.',
      highlights: [
        'Kotlin Coroutines concurrency architecture',
        'Expansive Android OEM & device support',
        'Custom hardware sensor integrations'
      ],
      metrics: 'Over 2.5B Active Devices'
    },
    {
      name: 'Flutter',
      subtitle: 'Google Cross-Platform SDK',
      icon: FlutterIcon,
      badge: 'Single Codebase',
      seoContent:
        'Deploy to iOS, Android, and Web simultaneously from a single codebase with 60+ FPS hardware-accelerated Skia rendering and rapid OTA updates.',
      highlights: [
        'Single codebase for iOS, Android & Web',
        'Hardware-accelerated Skia graphics engine',
        'Hot reload for rapid feature releases'
      ],
      metrics: '60+ FPS Skia Rendering'
    },
    {
      name: 'React Native',
      subtitle: 'Meta Cross-Platform Engine',
      icon: ReactIcon,
      badge: 'Native Architecture',
      seoContent:
        'We develop enterprise React Native applications using the New Architecture (Fabric & TurboModules) for near-native iOS and Android performance with shared React logic.',
      highlights: [
        'New Architecture with Fabric & TurboModules',
        'Over-the-Air (OTA) updates for rapid deployment',
        'Shared React ecosystem and hooks architecture'
      ],
      metrics: 'Near-Native 60 FPS UX'
    }
  ];

  return (
    <section id="mobile-technologies" className="scroll-mt-28 section-spacing px-6 lg:px-12 bg-white relative overflow-hidden border-b border-[rgba(47,107,255,0.08)]">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-l from-[#2563EB]/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4"
            >
              <Smartphone size={14} />
              <span>MOBILE PLATFORMS</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
            >
              Mobile Application <span className="bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#38BDF8] bg-clip-text text-transparent">Development</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-500 max-w-lg font-normal leading-relaxed"
          >
            We engineer high-performance iOS, Android, and Flutter mobile applications designed for seamless UX, high retention, and enterprise security.
          </motion.p>
        </div>

        {/* 4 Mobile Technologies Slider (Single row of 3 cards per view) */}
        <TechCardGridSlider>
          {mobileTechs.map((tech) => (
            <div key={tech.name} className="flex w-full h-full">
              <TechInteractiveFlipCard
                name={tech.name}
                subtitle={tech.subtitle}
                icon={tech.icon}
                badge={tech.badge}
                seoContent={tech.seoContent}
                highlights={tech.highlights}
                metrics={tech.metrics}
              />
            </div>
          ))}
        </TechCardGridSlider>
      </div>
    </section>
  );
}
