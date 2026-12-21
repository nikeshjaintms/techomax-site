"use client";
import React from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  PhoneCall,
  Code2,
  PartyPopper,
  ArrowRight
} from 'lucide-react';

export default function HiringProcess() {
  const steps = [
    {
      number: '01',
      title: 'Apply',
      description:
        'Submit your resume, portfolio, or GitHub profile. Our talent team reviews every application within 48 hours.',
      icon: FileText,
      badge: 'Quick Application',
    },
    {
      number: '02',
      title: 'Screening',
      description:
        'A friendly 30-minute introductory call to align on your career goals, experience, and cultural fit.',
      icon: PhoneCall,
      badge: 'Alignment Call',
    },
    {
      number: '03',
      title: 'Technical Interview',
      description:
        'An interactive architecture and practical coding discussion with our senior engineering leads—no whiteboarding puzzles.',
      icon: Code2,
      badge: 'Practical Discussion',
    },
    {
      number: '04',
      title: "You're Hired",
      description:
        'Receive a competitive offer, comprehensive onboarding schedule, and welcome kit to kickstart your journey.',
      icon: PartyPopper,
      badge: 'Welcome Aboard',
    },
  ];

  return (
    <section className="section-spacing bg-slate-50 font-sans relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="section-subtitle justify-center">
            INTERVIEW WORKFLOW
          </div>
          <h2 className="section-title mb-5">
            Our Transparent <span className="text-blue-gradient">4-Step Hiring Process</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            We value your time. Our hiring process is designed to be efficient, respectful, and transparent—so you can showcase your real engineering strengths without unnecessary hoops.
          </p>
        </div>

        {/* Modern Horizontal Timeline (Desktop) & Vertical (Mobile) */}
        <div className="relative mt-8">
          
          {/* Animated Horizontal Connecting Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-14 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-[#2F6BFF]/20 via-[#2F6BFF] to-[#00D9FF] z-0">
            <motion.div
              className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-transparent via-white to-transparent opacity-80"
              animate={{ x: [0, 900, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Step Gradient Circle with Hover Glow */}
                  <div className="relative mb-6">
                    {/* Glowing backlight on hover */}
                    <div className="absolute -inset-2 bg-gradient-to-r from-[#2F6BFF] to-[#00D9FF] rounded-full blur-lg opacity-0 group-hover:opacity-75 transition-opacity duration-300" />

                    <div className="relative w-24 h-24 rounded-full bg-blue-gradient flex flex-col items-center justify-center text-white shadow-[0_12px_25px_rgba(47,107,255,0.35)] group-hover:scale-105 transition-transform duration-300 border-2 border-white/30">
                      <span className="text-xs font-mono font-bold tracking-widest text-[#00D9FF]">
                        {step.number}
                      </span>
                      <IconComponent size={26} className="mt-1" />
                    </div>

                    {/* Step indicator arrow for mobile/tablet */}
                    {index < steps.length - 1 && (
                      <div className="lg:hidden absolute -bottom-5 left-1/2 -translate-x-1/2 text-blue-600/60 animate-bounce">
                        ↓
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="glass-card w-full rounded-2xl p-6 group-hover:-translate-y-2 group-hover:border-blue-600/40 group-hover:shadow-[0_20px_45px_rgba(18,59,143,0.14)] transition-all duration-300 bg-white/95">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-blue-600 border border-blue-600/20 mb-3">
                      {step.badge}
                    </span>

                    <h3 className="text-lg font-bold text-slate-800 font-heading mb-2.5 group-hover:text-blue-600 transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Quick assurance footer */}
        <div className="mt-16 text-center">
          <p className="text-xs sm:text-sm text-[#64748B] font-medium">
            💡 Have questions about our interview format? Reach out to our talent team at{' '}
            <a
              href="mailto:info@techomaxsolution.com"
              className="text-blue-600 font-semibold underline hover:text-slate-800 transition-colors"
            >
              info@techomaxsolution.com
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
