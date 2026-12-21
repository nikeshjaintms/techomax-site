"use client";
import Image from "next/image";
import { motion } from 'motion/react';
import { HeartHandshake, Rocket, BookOpen, Globe, Sparkles } from 'lucide-react';

export default function TeamCulture() {
  return (
    <section className="section-spacing px-6 lg:px-12 relative bg-white overflow-hidden">
      <div className="max-w-[1320px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Overlapping Floating Image Cards Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full max-w-[520px] mx-auto aspect-[4/3] sm:aspect-square">
              
              {/* Main Base Team Culture Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="w-[85%] h-[80%] rounded-[32px] overflow-hidden glass-card p-3 shadow-[0_20px_50px_rgba(41,98,255,0.12)] relative z-10"
              >
                <div className="relative w-full h-full rounded-[24px] overflow-hidden">
                  <Image
                    src="/images/team_culture_office.png"
                    alt="Techomax Engineering Team Culture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </motion.div>

              {/* Overlapping Floating Card 1 - Learning & Hackathons */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -right-2 sm:right-0 z-20 w-48 sm:w-60 glass-card p-4 rounded-[24px] shadow-xl border border-[rgba(41,98,255,0.15)] flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-600 shrink-0">
                  <BookOpen size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111827]">Continuous Learning</p>
                  <p className="text-[11px] text-[#6B7280]">Weekly tech talks & certifications</p>
                </div>
              </motion.div>

              {/* Overlapping Floating Card 2 - Remote & Global */}
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-6 -left-2 sm:left-0 z-20 w-52 sm:w-64 glass-card p-4 rounded-[24px] shadow-xl border border-[rgba(41,98,255,0.15)] flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
                  <Globe size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111827]">Global & Hybrid</p>
                  <p className="text-[11px] text-[#6B7280]">Flexible remote-first freedom</p>
                </div>
              </motion.div>

            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-6 space-y-8">
            <div className="section-subtitle">
              <HeartHandshake size={16} />
              <span>People & Environment</span>
            </div>

            <h2 className="section-title">
              A Culture Built On <br />
              <span className="text-blue-600">Autonomy & Excellence</span>
            </h2>

            <p className="text-lg text-[#6B7280] leading-relaxed font-normal">
              At Techomax, we foster a creative environment where engineers, designers, and strategists operate at the peak of their potential. We prioritize psychological safety, rapid iteration, and intellectual curiosity.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: Rocket,
                  title: "Ownership & Autonomy",
                  text: "Every team member leads projects directly, driving architectural decisions with full trust."
                },
                {
                  icon: BookOpen,
                  title: "Continuous Upskilling",
                  text: "We sponsor conference tickets, AWS/Google Cloud certifications, and AI research budgets."
                },
                {
                  icon: Sparkles,
                  title: "Innovation Hackathons",
                  text: "Quarterly hackathons to prototype wild ideas, many of which turn into core client features."
                }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-[20px] glass-card border border-[rgba(41,98,255,0.06)] hover:border-blue-600/30 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-[16px] bg-blue-600/10 flex items-center justify-center text-blue-600 shrink-0">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[#111827] font-heading">{item.title}</h4>
                      <p className="text-sm text-[#6B7280] mt-1">{item.text}</p>
                    </div>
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
