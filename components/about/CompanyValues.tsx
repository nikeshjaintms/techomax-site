"use client";
import { motion } from 'motion/react';
import { Lightbulb, Shield, Eye, Award } from 'lucide-react';

const values = [
  {
    num: "01",
    title: "Innovation",
    icon: Lightbulb,
    summary: "Relentless Technological Curiosity",
    description: "We refuse the status quo. Every engineer at Techomax is encouraged to experiment with emerging technologies, AI architectures, and modern methodologies."
  },
  {
    num: "02",
    title: "Integrity",
    icon: Shield,
    summary: "Uncompromising Ethical Standards",
    description: "We honor every commitment. From strict NDA compliance to clean code standards, transparency and reliability form the bedrock of our client relationships."
  },
  {
    num: "03",
    title: "Transparency",
    icon: Eye,
    summary: "Open & Real-Time Collaboration",
    description: "No hidden costs or black-box development. Our clients enjoy direct access to sprint boards, real-time code repositories, and weekly milestone reviews."
  },
  {
    num: "04",
    title: "Customer Success",
    icon: Award,
    summary: "Obsessed With Client ROI",
    description: "Your business metrics are our true KPI. We don't just ship software; we partner deeply to drive revenue growth, user retention, and enterprise value."
  }
];

export default function CompanyValues() {
  return (
    <section className="section-spacing px-6 lg:px-12 relative bg-white overflow-hidden">
      {/* Subtle blueprint grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-[1320px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="section-subtitle justify-center">
            <Award size={16} />
            <span>Ethos & DNA</span>
          </div>
          <h2 className="section-title">
            Our Core <span className="text-blue-600">Company Values</span>
          </h2>
          <p className="mt-4 text-lg text-[#6B7280]">
            The foundational principles that guide every decision, line of code, and client interaction at Techomax.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {values.map((item, idx) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-10 sm:p-12 glass-card rounded-[32px] overflow-hidden border border-[rgba(41,98,255,0.08)] transition-all duration-500 hover:-translate-y-2 hover:border-blue-600/40 hover:shadow-[0_25px_60px_rgba(41,98,255,0.14)]"
              >
                {/* Background Huge Number Watermark */}
                <div className="absolute -bottom-6 -right-4 select-none pointer-events-none text-[120px] sm:text-[140px] font-black font-heading text-blue-600/[0.05] group-hover:text-blue-600/[0.12] transition-colors duration-500">
                  {item.num}
                </div>

                {/* Top Icon and Label */}
                <div className="flex items-center justify-between mb-8 relative z-10">
                  <div className="w-14 h-14 rounded-[20px] bg-blue-600/10 border border-blue-600/15 flex items-center justify-center text-blue-600 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Icon size={26} className="stroke-[1.75]" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-blue-600 uppercase bg-blue-600/10 px-4 py-1.5 rounded-full">
                    VALUE {item.num}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-3xl font-bold text-[#111827] font-heading mb-2 group-hover:text-blue-600 transition-colors relative z-10">
                  {item.title}
                </h3>

                <p className="text-sm font-semibold text-blue-600 mb-4 relative z-10">
                  {item.summary}
                </p>

                <p className="text-[#6B7280] text-base leading-relaxed font-normal relative z-10">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
