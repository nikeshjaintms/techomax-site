"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import WaveLinesBackground from '@/components/common/WaveLinesBackground';

export default function CTASection({ onStartProject }: { onStartProject?: () => void }) {
  const router = useRouter();
  const handleClick = () => {
    if (onStartProject) {
      onStartProject();
    } else {
      router.push('/contact');
    }
  };
  return (
    <section className="py-16 md:py-[130px] px-4 sm:px-6 md:px-16 lg:px-20 relative bg-slate-50 overflow-hidden font-sans border-t border-blue-600/10">
      {/* Concentric Wave Vector Background on Left Side */}
      <WaveLinesBackground strokeColor="#2563EB" />

      {/* Centered Aesthetic White Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-[920px] mx-auto text-center relative z-10 rounded-[28px] sm:rounded-[32px] p-7 sm:p-12 md:p-16 border border-blue-600/20 shadow-[0_20px_60px_rgba(18,59,143,0.08)] bg-white/95 backdrop-blur-xl"
      >
        <h2 className="section-title mb-6">
          Ready to turn your idea into <br />
          <span className="text-blue-gradient">
            reality?
          </span>
        </h2>
        <p className="text-lg sm:text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto mb-10 font-normal">
          Partner with Techomax to build scalable software solutions, improve operational efficiency, and accelerate your digital transformation.
        </p>
        <button
          onClick={handleClick}
          className="btn-primary-luxury group"
        >
          <span>Get Started</span>
          <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
}
