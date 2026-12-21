"use client";
import React from 'react';
import Image from "next/image";
import { motion } from 'motion/react';
import {
  Sparkles,
  BookOpen,
  ShieldCheck,
  Globe,
  Award,
  Users,
  HeartHandshake
} from 'lucide-react';

export default function CareerCulture() {
  const cards = [
    {
      title: 'Innovation',
      icon: Sparkles,
      iconColor: 'text-blue-600',
      iconBg: 'bg-slate-100',
      description:
        'Work with cutting-edge AI, modern cloud architectures, and next-gen web frameworks that push industry boundaries every single day.',
      badge: 'R&D Culture',
    },
    {
      title: 'Learning',
      icon: BookOpen,
      iconColor: 'text-amber-500',
      iconBg: 'bg-amber-50',
      description:
        'Continuous upskilling with dedicated conference budgets, industry certifications, and weekly internal engineering guilds.',
      badge: '100% Funded',
    },
    {
      title: 'Ownership',
      icon: ShieldCheck,
      iconColor: 'text-emerald-500',
      iconBg: 'bg-emerald-50',
      description:
        'Lead product features from initial conception to production deployment with autonomy, trust, and direct customer impact.',
      badge: 'High Impact',
    },
    {
      title: 'Global Exposure',
      icon: Globe,
      iconColor: 'text-[#00D9FF]',
      iconBg: 'bg-[#00D9FF]/10',
      description:
        'Collaborate with international enterprise clients and fast-growing tech disruptors across North America, Europe, and Asia.',
      badge: 'Global Teams',
    },
  ];

  return (
    <section
      id="why-join-us"
      className="section-spacing bg-slate-50 font-sans relative overflow-hidden"
    >
      {/* Subtle Blueprint grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute -top-40 right-0 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Office & Team Visual Composition */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden p-3 bg-gradient-to-br from-[#2F6BFF]/30 via-white/40 to-[#00D9FF]/30 shadow-[0_20px_50px_rgba(18,59,143,0.12)] border border-white/80 backdrop-blur-md"
            >
              {/* Main Image Container */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-800">
                <Image
                  src="/images/team_culture_office.png"
                  alt="Techomax Office & Team Culture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-800/80 via-[#081B4B]/20 to-transparent" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                  <div>
                    <div className="text-xs uppercase tracking-widest font-semibold text-[#00D9FF] mb-1">
                      Bharuch Headquarters
                    </div>
                    <div className="text-xl sm:text-2xl font-bold font-heading">
                      A Culture Built on Collaboration
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0">
                    <HeartHandshake size={24} className="text-[#00D9FF]" />
                  </div>
                </div>
              </div>

              {/* FLOATING GLASS STAT CARD 1: Employee Retention */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -top-4 -right-4 sm:-right-6 glass-card rounded-2xl p-4 border border-blue-600/25 shadow-[0_15px_35px_rgba(18,59,143,0.14)] bg-white/95 max-w-[200px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0 font-bold">
                    <Award size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-800 font-heading">
                      94% Retention
                    </div>
                    <div className="text-[11px] text-[#64748B]">
                      Long-Term Growth
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* FLOATING GLASS STAT CARD 2: Active Engineers */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-5 -left-4 sm:-left-6 glass-card rounded-2xl p-4 border border-blue-600/25 shadow-[0_15px_35px_rgba(18,59,143,0.14)] bg-white/95 max-w-[220px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-gradient text-white flex items-center justify-center shrink-0">
                    <Users size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-800 font-heading">
                      100+ Innovators
                    </div>
                    <div className="text-[11px] text-blue-600 font-semibold">
                      Global & Distributed
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Heading + 4 Premium Cards */}
          <div className="lg:col-span-6">
            <div className="text-left mb-10">
              <div className="section-subtitle">
                CULTURE & ENGINEERING DNA
              </div>
              <h2 className="section-title mb-5">
                Why You'll Love{' '}
                <span className="text-blue-gradient">Working Here</span>
              </h2>
              <p className="text-slate-500 text-base md:text-lg leading-relaxed">
                We don’t just build software—we cultivate an environment where ambitious developers, architects, and designers have the autonomy and resources to create their best work.
              </p>
            </div>

            {/* 2x2 Grid of 4 Premium Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {cards.map((card, index) => {
                const IconComponent = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card rounded-2xl p-6 group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-600/30 hover:shadow-[0_16px_40px_rgba(18,59,143,0.12)] bg-white/90"
                  >
                    {/* Top gradient border on hover */}
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-xl ${card.iconBg} ${card.iconColor} border border-[rgba(18,59,143,0.08)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-gradient group-hover:text-white group-hover:border-transparent`}
                      >
                        <IconComponent size={22} strokeWidth={1.8} />
                      </div>

                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-blue-600 border border-blue-600/20">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-800 font-heading mb-2.5 group-hover:text-blue-600 transition-colors">
                      {card.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {card.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
