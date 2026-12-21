"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  Rocket,
  ArrowRight,
  Mail,
  Sparkles,
  Cpu,
  Code2
} from 'lucide-react';

interface CareerCTAProps {
  onExplorePositions?: () => void;
}

export default function CareerCTA({ onExplorePositions }: CareerCTAProps) {
  const handleScrollToPositions = () => {
    if (onExplorePositions) {
      onExplorePositions();
    } else {
      const el = document.getElementById('open-positions');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleSendResume = () => {
    window.location.href = 'mailto:info@techomaxsolution.com?subject=Spontaneous%20Application%20-%20Techomax%20Careers';
  };

  return (
    <section className="section-spacing relative bg-gradient-to-br from-[#0c1e33] via-[#123B8F]/85 to-[#0c1e33] text-white overflow-hidden font-sans">
      {/* Dark Animated Background Gradients & Glow */}
      <div className="absolute inset-0 bg-blueprint-lines opacity-20 pointer-events-none" />

      {/* Large Glowing Ambient Spheres */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-gradient-to-br from-[#2F6BFF]/30 via-[#3CCBFF]/20 to-transparent rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-32 -right-32 w-[650px] h-[650px] bg-gradient-to-tl from-[#00D9FF]/25 via-[#2F6BFF]/20 to-transparent rounded-full blur-3xl pointer-events-none"
      />

      {/* Main Container */}
      <div className="max-w-[1100px] mx-auto px-6 lg:px-12 relative z-10 text-center">
        
        {/* Small Glowing Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-blue-200 text-xs font-semibold tracking-wider uppercase mb-8 shadow-inner"
        >
          <Rocket size={14} className="text-[#00D9FF]" />
          <span>SHAPE THE FUTURE OF TECH</span>
        </motion.div>

        {/* Large Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12] mb-6 font-heading text-white"
        >
          Ready to Build Something{' '}
          <span className="bg-gradient-to-r from-[#3B82F6] via-[#00D9FF] to-white bg-clip-text text-transparent">
            Extraordinary?
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-300 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Join a company where innovation, learning, and collaboration drive everything we do. Whether you are an experienced architect or a passionate rising developer, your next big leap starts here.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          <button
            id="cta-view-open-roles"
            onClick={handleScrollToPositions}
            className="btn-primary-luxury group px-8 py-4 text-base font-bold shadow-[0_10px_35px_rgba(47,107,255,0.45)] hover:shadow-[0_15px_45px_rgba(47,107,255,0.6)]"
          >
            <span>View Open Roles</span>
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>

          <Link
            id="cta-send-resume"
            href="/contact"
            className="btn-ghost-white px-8 py-4 text-base font-bold hover:bg-white/25 transition-all border-white/30 inline-flex items-center gap-2"
          >
            <Mail size={18} className="text-[#123B8F]" />
            <span>Send Resume</span>
          </Link>
        </motion.div>

        {/* Spontaneous Applications Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 pt-8 border-t border-white/15 text-xs sm:text-sm text-slate-300"
        >
          <span>Don't see an exact match for your profile? Send a spontaneous application to </span>
          <a
            href="mailto:info@techomaxsolution.com"
            className="text-[#00D9FF] font-semibold underline hover:text-white transition-colors"
          >
            info@techomaxsolution.com
          </a>
        </motion.div>

      </div>
    </section>
  );
}
