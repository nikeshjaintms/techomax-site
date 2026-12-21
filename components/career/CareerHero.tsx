"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface CareerHeroProps {
  onExplorePositions?: () => void;
  onJoinTeam?: () => void;
}

export default function CareerHero({
  onExplorePositions,
  onJoinTeam,
}: CareerHeroProps) {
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

  const handleScrollToCulture = () => {
    if (onJoinTeam) {
      onJoinTeam();
    } else {
      const el = document.getElementById('why-join-us');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="relative flex items-center min-h-[520px] md:min-h-[560px] lg:min-h-[600px] w-full pt-[112px] md:pt-[130px] lg:pt-[150px] pb-14 md:pb-16 overflow-hidden font-sans bg-slate-900">
      {/* Background Image & Parallax Effect matching AboutHero & ServicesHero */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <Image
          src="/images/hero_team_laptop.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Premium Overlay: Navy gradient from left to right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1e33]/95 via-[#0c1e33]/85 to-[#0c1e33]/70" />

        {/* Additional full overlay for baseline contrast */}
        <div className="absolute inset-0 bg-[#0c1e33]/40" />

        {/* Radial blue glow behind text for contrast */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

        {/* Vertical grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px)] bg-[size:25%]" />

        {/* Floating Micro Animations */}
        <motion.div
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute left-[25%] w-1.5 h-1.5 bg-white/40 rounded-full -translate-x-[3px] shadow-[0_0_10px_#fff]"
        />
        <motion.div
          animate={{ top: ['100%', '0%', '100%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute left-[50%] w-1.5 h-1.5 bg-white/40 rounded-full -translate-x-[3px] shadow-[0_0_10px_#fff]"
        />
        <motion.div
          animate={{ top: ['20%', '80%', '20%'] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="absolute left-[75%] w-1.5 h-1.5 bg-white/40 rounded-full -translate-x-[3px] shadow-[0_0_10px_#fff]"
        />
      </motion.div>

      <div className="max-w-[1320px] w-full mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Main Content Container limited to ~650px - Exact same height & padding as AboutHero */}
        <div className="flex flex-col items-start text-white max-w-[650px]">
          
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex items-center gap-2 text-[14px] md:text-[15px] font-medium mb-10"
          >
            <a href="/" className="text-slate-300 hover:text-white transition-colors">
              Home
            </a>
            <span className="text-slate-500">/</span>
            <span className="text-white font-bold">Career</span>
          </motion.div>

          {/* Eyebrow Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="flex items-center gap-4 text-[12px] md:text-[13px] font-medium uppercase tracking-[0.2em] text-[#F5F7FA] mb-5"
          >
            <div className="w-10 h-[2px] bg-gradient-to-r from-white to-[#2F6BFF]" />
            SHAPE THE FUTURE OF DIGITAL INNOVATION
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="text-4xl md:text-5xl lg:text-6xl font-black font-heading leading-tight tracking-tight text-white mb-6"
          >
            Build Products.{' '}
            <span className="bg-gradient-to-r from-[#2F6BFF] via-[#00D9FF] to-white bg-clip-text text-transparent">
              Build Your Future.
            </span>
          </motion.h1>

          {/* Tagline/Desc */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="text-[18px] md:text-[20px] text-[#F5F7FA] font-normal leading-[1.8] max-w-[550px] mb-9"
          >
            Join a team of passionate engineers, designers, and innovators building world-class digital solutions for businesses across the globe.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              id="btn-view-open-positions"
              onClick={handleScrollToPositions}
              className="btn-primary-luxury group px-7 py-4 text-base shadow-[0_8px_30px_rgba(47,107,255,0.28)] hover:shadow-[0_12px_36px_rgba(47,107,255,0.4)]"
            >
              <span>View Open Positions</span>
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <button
              id="btn-join-team"
              onClick={handleScrollToCulture}
              className="btn-ghost-white px-7 py-4 text-base hover:bg-slate-100 transition-all border-white/25"
            >
              <span>Join Our Team</span>
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
