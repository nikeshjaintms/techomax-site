"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import WaveLinesBackground from '@/components/common/WaveLinesBackground';

interface ServicesLandingCTAProps {
  onContactUs?: () => void;
}

export default function ServicesLandingCTA({ onContactUs }: ServicesLandingCTAProps) {
  const router = useRouter();
  const handleClick = () => {
    if (onContactUs) {
      onContactUs();
    } else {
      router.push('/contact');
    }
  };
  return (
    <section className="section-spacing px-6 md:px-16 lg:px-20 relative bg-slate-50 overflow-hidden font-sans">
      {/* Concentric Wave Vector Background (Matched with Reference Site) */}
      <WaveLinesBackground strokeColor="#2563EB" />

      <div className="max-w-[900px] mx-auto text-center relative z-10 glass-card rounded-[32px] p-12 md:p-16 border border-blue-600/20 shadow-[0_20px_60px_rgba(18,59,143,0.08)] bg-white">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-slate-800 mb-6 leading-tight">
          Ready to turn your idea into <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2F6BFF] to-[#0051FF]">
            reality?
          </span>
        </h2>
        <p className="text-lg sm:text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto mb-10">
          Partner with Techomax to transform your engineering roadmap, deploy intelligent software, and achieve unprecedented business growth.
        </p>
        <button
          onClick={handleClick}
          className="btn-primary-luxury group inline-flex items-center justify-center text-sm md:text-base py-4 px-9 rounded-2xl cursor-pointer"
        >
          <span>Start Your Project</span>
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform ml-2" />
        </button>
      </div>
    </section>
  );
}
