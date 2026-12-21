"use client";
import React from 'react';
import Image from "next/image";
import { motion } from 'motion/react';
import {
  BookOpen,
  Users,
  Award,
  TrendingUp,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function CareerLearningGrowth() {
  const growthPillars = [
    {
      title: 'Training Programs',
      description:
        'Weekly internal engineering guilds, hands-on workshops, and AI developer bootcamps designed to keep you ahead of modern tech trends.',
      icon: BookOpen,
      iconBg: 'bg-slate-100',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Mentorship & Coaching',
      description:
        'Dedicated 1-on-1 coaching with senior engineering leads and principal architects from day one to guide your technical mastery.',
      icon: Users,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      title: 'Funded Certifications',
      description:
        '100% company-sponsored technical certifications for AWS, Google Cloud, Laravel, Python, and enterprise security frameworks.',
      icon: Award,
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      title: 'Transparent Career Roadmap',
      description:
        'Clear, merit-based career progression ladders with bi-annual performance reviews and structured salary increments.',
      icon: TrendingUp,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
  ];

  return (
    <section className="section-spacing bg-white font-sans relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Content + 4 Pillars */}
          <div className="lg:col-span-6">
            <div className="text-left mb-10">
              <div className="section-subtitle">
                CONTINUOUS ADVANCEMENT
              </div>
              <h2 className="section-title mb-5">
                Accelerate Your Career With{' '}
                <span className="text-blue-gradient">Structured Growth</span>
              </h2>
              <p className="text-slate-500 text-base md:text-lg leading-relaxed">
                We believe our greatest asset is our engineering talent. That is why we provide dedicated learning budgets, clear progression frameworks, and personalized mentorship to help you grow from junior developer to principal architect.
              </p>
            </div>

            {/* Structured Pillars Grid */}
            <div className="space-y-6">
              {growthPillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="glass-card rounded-2xl p-6 group relative overflow-hidden transition-all duration-300 hover:border-blue-600/30 hover:shadow-[0_12px_35px_rgba(18,59,143,0.1)] bg-white/95"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl ${pillar.iconBg} ${pillar.iconColor} border border-[rgba(18,59,143,0.08)] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-gradient group-hover:text-white group-hover:border-transparent`}
                      >
                        <IconComponent size={22} strokeWidth={1.8} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-800 font-heading mb-1.5 group-hover:text-blue-600 transition-colors">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Modern Enterprise Illustration + Floating Achievement Cards */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden p-3 bg-gradient-to-br from-[#2F6BFF]/25 via-white/40 to-[#3CCBFF]/25 shadow-[0_20px_50px_rgba(18,59,143,0.12)] border border-white/80 backdrop-blur-md"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-800">
                <Image
                  src="/images/cloud_enterprise_architecture.png"
                  alt="Techomax Learning & Cloud Architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-800/80 via-[#081B4B]/20 to-transparent" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                  <div>
                    <div className="text-xs uppercase tracking-widest font-semibold text-[#3CCBFF] mb-1">
                      Engineering Guilds
                    </div>
                    <div className="text-xl sm:text-2xl font-bold font-heading">
                      Continuous Technical Mastery
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0">
                    <Sparkles size={24} className="text-[#3CCBFF]" />
                  </div>
                </div>
              </div>

              {/* FLOATING CARD 1 (Top Left): 100% Certified */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -top-4 -left-4 sm:-left-6 glass-card rounded-2xl p-4 border border-blue-600/25 shadow-[0_15px_35px_rgba(18,59,143,0.14)] bg-white/95 max-w-[200px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-gradient text-white flex items-center justify-center shrink-0">
                    <Award size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-800 font-heading">
                      100% Certified
                    </div>
                    <div className="text-[11px] text-blue-600 font-semibold">
                      Cloud & AI Programs
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* FLOATING CARD 2 (Bottom Right): Fast-Track Progression */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-5 -right-4 sm:-right-6 glass-card rounded-2xl p-4 border border-emerald-500/30 shadow-[0_15px_35px_rgba(18,59,143,0.14)] bg-white/95 max-w-[220px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0 font-bold">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-800 font-heading">
                      2x Faster Growth
                    </div>
                    <div className="text-[11px] text-[#64748B]">
                      Merit-Based Ladder
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
