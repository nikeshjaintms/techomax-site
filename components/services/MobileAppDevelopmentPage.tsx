"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

interface MobileAppDevelopmentPageProps {
  onNavigateToContact?: () => void;
  onNavigateToServices?: () => void;
}

const SECTIONS = [
  {
    title: "iOS Apps Development",
    desc: "We develop powerful iOS applications using the latest Apple technologies including Swift, SwiftUI, and Combine frameworks. Our iOS apps are crafted to meet Apple's strict Human Interface Guidelines, ensuring a seamless experience across iPhone, iPad, Apple Watch, and Apple Vision Pro.\n\nBenefit from Metal GPU acceleration, FaceID/TouchID security, Apple Pay integration, and CoreData cloud sync — all built to run at 60fps.",
    checks: ["Swift 5 & SwiftUI Native", "FaceID / TouchID Security", "Apple Pay & In-App Purchases", "ARKit 3D Spatial Experiences"],
    image: "/iso-mobile-app.png",
    align: "left"
  },
  {
    title: "Android Apps Development",
    desc: "We engineer Android applications using Kotlin Coroutines, Jetpack Compose, and Material 3 design tokens. Our Android apps are optimized across thousands of device viewports and OEM configurations to guarantee a consistent, polished experience.\n\nFrom Google Pay integration to background workers, biometric login and Play Protect certification — we deliver production-ready Android engineering.",
    checks: ["Kotlin & Jetpack Compose", "Google Pay Integration", "Background Workers & Sync", "Play Protect Certified"],
    image: "/android-mobile-app.png",
    align: "right"
  },
  {
    title: "Hybrid App Development",
    desc: "Ideal for enterprise employee portals, field inspection tools, and internal B2B apps, hybrid applications let you package web technologies securely as mobile apps with native device bridge access.\n\nUsing Ionic and Cordova architectures, we build hybrid apps that give you the best of both worlds — broad platform compatibility with access to native device hardware.",
    checks: ["Native Device Bridge Access", "Web-First Architecture", "Enterprise B2B Portals", "Secure Local Data Storage"],
    image: "/hybrid-mobile-app.png",
    align: "left"
  },
  {
    title: "Cross Platform Apps",
    desc: "Deploy to iOS and Android simultaneously from a single codebase without compromising performance or native UI quality. Using Flutter (Dart) and React Native with TypeScript, we cut your time-to-market by 40% while maintaining full native rendering engine performance.\n\nWith over-the-air hot updates and shared business logic, your team ships faster across every platform.",
    checks: ["Single Codebase for Both OS", "Native UI Rendering Engine", "Over-the-Air (OTA) Hot Updates", "40% Faster MVP Release"],
    image: "/cross-platform-app.png",
    align: "right"
  },
  {
    title: "Progressive Web App (PWA) Development",
    desc: "Deliver app-like experiences directly through the browser without any App Store download friction. Users can install your PWA on their home screen, receive push notifications, and operate fully offline using Service Workers.\n\nPWAs combine the reach of the web with the feel of a native app — ideal for businesses that want to maximize audience reach without maintaining separate native codebases.",
    checks: ["Home Screen Installation", "Offline Service Workers", "Native Push Notifications", "Zero App Store Friction"],
    image: "/pwa-app.png",
    align: "left"
  }
];

export default function MobileAppDevelopmentPage({
  onNavigateToContact,
  onNavigateToServices
}: MobileAppDevelopmentPageProps) {

  const handleStartProject = () => {
    if (onNavigateToContact) {
      onNavigateToContact();
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-blue-600/20 selection:text-blue-600 overflow-clip">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative flex items-center pt-[112px] pb-[64px] md:pt-[165px] md:pb-[96px] overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#0F172A] to-slate-900" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
        </div>

        <div className="max-w-[1320px] w-full mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col items-start text-white max-w-[800px]">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 text-[13px] font-medium mb-10 text-slate-400 tracking-wide"
            >
              <Link href="/" className="hover:text-white transition-colors cursor-pointer">Home</Link>
              <ChevronRight size={14} className="opacity-60" />
              {onNavigateToServices ? (
                <button onClick={onNavigateToServices} className="hover:text-white transition-colors cursor-pointer">Services</button>
              ) : (
                <Link href="/services" className="hover:text-white transition-colors cursor-pointer">Services</Link>
              )}
              <ChevronRight size={14} className="opacity-60" />
              <span className="text-white font-semibold">Mobile App Development</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-10 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400" />
              <span className="text-[12px] font-bold uppercase tracking-[0.25em] text-blue-400">OUR SERVICES • MOBILE</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-[72px] font-black font-heading leading-[1.1] tracking-tight text-white mb-6 sm:mb-8"
            >
              Mobile App <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Development</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-slate-300 leading-relaxed mb-12 max-w-[640px]"
            >
              We think of Mobile First! We engineer mission-critical iOS, Android, and hybrid mobile applications that combine Apple Design Award aesthetics with bulletproof cloud architectures.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-5"
            >
              <button
                onClick={handleStartProject}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-[15px] shadow-[0_8px_25px_rgba(37,99,235,0.4)] transition-all duration-300 group cursor-pointer border border-blue-500/50"
              >
                <span>Build Your Mobile App</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onNavigateToServices}
                className="px-8 py-4 rounded-xl bg-slate-800/60 hover:bg-slate-700 text-white font-bold text-[15px] border border-slate-600 transition-all cursor-pointer backdrop-blur-sm"
              >
                View All Services
              </button>
            </motion.div>
          </div>
        </div>
      </section>



      {/* ── SERVICE SECTIONS ─────────────────────────────────────────── */}
      <section className="section-spacing-sm">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 space-y-6 md:space-y-10">
          {SECTIONS.map((sec, idx) => {
            const isRight = sec.align === 'right';
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-[32px] border border-slate-200/80 shadow-sm hover:shadow-[0_16px_40px_rgba(124,58,255,0.07)] transition-all duration-300 overflow-hidden"
              >
                <div className="h-1 bg-gradient-to-r from-blue-600 to-cyan-400" />

                <div className={`grid grid-cols-1 lg:grid-cols-2 items-center gap-0`}>
                  {/* Image */}
                  <div className={`relative min-h-[300px] sm:min-h-[400px] lg:min-h-[100%] h-full w-full bg-slate-50 order-1 ${isRight ? 'lg:order-2' : 'lg:order-1'}`}>
                    <Image
                      src={sec.image}
                      alt={sec.title}
                      onError={(e) => { e.currentTarget.style.opacity = '0.5'; }}
                      fill
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Content */}
                  <div className={`p-6 sm:p-10 lg:p-14 order-2 ${isRight ? 'lg:order-1' : 'lg:order-2'}`}>
                    <h2 className="text-2xl md:text-3xl font-black font-heading text-slate-800 mb-5 leading-tight">{sec.title}</h2>
                    <div className="space-y-3 text-slate-500 text-base leading-relaxed mb-7">
                      {sec.desc.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                      {sec.checks.map((c, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                          <CheckCircle2 size={15} className="text-blue-500 flex-shrink-0" />
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={handleStartProject}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-[0_8px_20px_rgba(37,99,235,0.3)] transition-all duration-300 group cursor-pointer"
                    >
                      <span>Get Started</span>
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── PREMIUM CTA ──────────────────────────────────────────────── */}
      <section className="section-spacing px-6 lg:px-12">
        <div className="max-w-[1000px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-[28px] sm:rounded-[40px] overflow-hidden bg-slate-900 p-7 sm:p-12 md:p-20 text-center border border-slate-800 shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-slate-900 to-slate-900" />
            <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-500/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-cyan-500/20 rounded-full blur-[100px]" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl lg:text-[52px] font-black font-heading text-white mb-6 leading-[1.15]">
                Ready to Launch Your<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Dream Mobile App?</span>
              </h2>
              <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-12">
                Partner with Techomax to build a high-performance iOS & Android app and scale to millions of users.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-5">
                <button
                  onClick={handleStartProject}
                  className="inline-flex items-center gap-3 px-9 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-[15px] shadow-[0_8px_30px_rgba(37,99,235,0.4)] transition-all duration-300 group cursor-pointer border border-blue-500/50"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={onNavigateToServices}
                  className="px-8 py-4 rounded-xl bg-slate-800/60 hover:bg-slate-700 text-white font-bold text-[15px] border border-slate-600 transition-all cursor-pointer backdrop-blur-sm"
                >
                  View All Services
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
