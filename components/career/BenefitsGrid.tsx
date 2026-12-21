"use client";
import React from 'react';
import { motion } from 'motion/react';
import {
  Banknote,
  Clock,
  GraduationCap,
  Monitor,
  PartyPopper,
  Globe2,
  HeartPulse,
  Award
} from 'lucide-react';

export default function BenefitsGrid() {
  const benefits = [
    {
      title: 'Competitive Salary',
      description:
        'Top-tier industry compensation packages with performance bonuses, transparent salary bands, and annual review increments.',
      icon: Banknote,
      iconColor: 'text-emerald-600',
      iconBg: 'bg-emerald-100',
      colSpan: 'lg:col-span-2',
      badge: 'Top Industry Pay',
    },
    {
      title: 'Flexible Hours',
      description:
        'Outcome-focused schedule that gives you control over your work hours and productivity peak times.',
      icon: Clock,
      iconColor: 'text-amber-600',
      iconBg: 'bg-amber-100',
      colSpan: 'lg:col-span-1',
      badge: 'Work Your Way',
    },
    {
      title: 'Learning Budget',
      description:
        'Annual stipend for courses, books, developer conferences, and paid technical certifications.',
      icon: GraduationCap,
      iconColor: 'text-purple-600',
      iconBg: 'bg-purple-100',
      colSpan: 'lg:col-span-1',
      badge: '100% Sponsored',
    },
    {
      title: 'Modern Workspace',
      description:
        'State-of-the-art office in Golden Square, Bharuch, with ergonomic workstations, dual-monitor setups, high-end laptops, and collaborative zones.',
      icon: Monitor,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-100',
      colSpan: 'lg:col-span-2',
      badge: 'Ergonomic HQ',
    },
    {
      title: 'Team Events',
      description:
        'Regular coding hackathons, celebratory team dinners, tech retreats, and annual festival celebrations.',
      icon: PartyPopper,
      iconColor: 'text-pink-600',
      iconBg: 'bg-pink-100',
      colSpan: 'lg:col-span-1',
      badge: 'Vibrant Culture',
    },
    {
      title: 'Global Projects',
      description:
        'Work directly with Fortune-level enterprises and disruptive tech startups across international markets.',
      icon: Globe2,
      iconColor: 'text-[#00D9FF]',
      iconBg: 'bg-[#00D9FF]/15',
      colSpan: 'lg:col-span-1',
      badge: 'International Reach',
    },
    {
      title: 'Health Benefits',
      description:
        'Comprehensive health insurance coverage for you and your family, plus mental wellness initiatives and annual checkups.',
      icon: HeartPulse,
      iconColor: 'text-rose-600',
      iconBg: 'bg-rose-100',
      colSpan: 'lg:col-span-1',
      badge: 'Family Coverage',
    },
    {
      title: 'Recognition Programs',
      description:
        'Spot awards, employee of the quarter accolades, peer-nominated appreciation bonuses, and career milestone gifts.',
      icon: Award,
      iconColor: 'text-orange-600',
      iconBg: 'bg-orange-100',
      colSpan: 'lg:col-span-1',
      badge: 'Merit Rewarded',
    },
  ];

  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);

  const activeStyles: Record<string, string> = {
    'text-emerald-600': 'bg-emerald-50/70 border-emerald-400 shadow-[0_12px_32px_rgba(16,185,129,0.18)]',
    'text-amber-600': 'bg-amber-50/70 border-amber-400 shadow-[0_12px_32px_rgba(245,158,11,0.18)]',
    'text-purple-600': 'bg-purple-50/70 border-purple-400 shadow-[0_12px_32px_rgba(147,51,234,0.18)]',
    'text-blue-600': 'bg-blue-50/70 border-blue-500 shadow-[0_12px_32px_rgba(37,99,235,0.18)]',
    'text-pink-600': 'bg-pink-50/70 border-pink-400 shadow-[0_12px_32px_rgba(219,39,119,0.18)]',
    'text-[#00D9FF]': 'bg-cyan-50/70 border-cyan-400 shadow-[0_12px_32px_rgba(0,217,255,0.18)]',
    'text-rose-600': 'bg-rose-50/70 border-rose-400 shadow-[0_12px_32px_rgba(225,29,72,0.18)]',
    'text-orange-600': 'bg-orange-50/70 border-orange-400 shadow-[0_12px_32px_rgba(234,88,12,0.18)]',
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 100, damping: 20 } },
  };

  return (
    <section className="section-spacing bg-white font-sans relative overflow-hidden">

      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <div className="section-subtitle justify-center mb-6">
            EMPLOYEE PERKS & BENEFITS
          </div>
          <h2 className="section-title mb-5">
            Everything You Need to <span className="text-blue-gradient">Perform at Your Best</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            We invest in our people so they can build products that change industries. From financial rewards to well-being support, our benefits are designed around your holistic success.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((item, idx) => {
            const IconComponent = item.icon;
            const isActive = activeIdx === idx;
            return (
              <motion.div
                key={item.title}
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
                animate={{ scale: isActive ? 1.02 : 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                onClick={() => setActiveIdx(isActive ? null : idx)}
                className={`rounded-[24px] p-7 sm:p-8 flex flex-col justify-between h-full transition-all duration-300 group relative overflow-hidden cursor-pointer border ${
                  isActive
                    ? activeStyles[item.iconColor] || 'bg-blue-50/70 border-blue-500 shadow-lg'
                    : 'bg-white border-slate-200/80 hover:border-[#123B8F]/30 shadow-[0_4px_20px_rgba(18,59,143,0.05)] hover:shadow-[0_12px_32px_rgba(18,59,143,0.12)]'
                }`}
              >
                {/* Subtle top accent bar */}

                <div className="relative z-10">
                  {/* Top Bar: Large Colorful Icon + Badge */}
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl ${item.iconBg} ${item.iconColor} shadow-sm ring-1 ring-black/5 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md`}
                    >
                      <IconComponent size={24} strokeWidth={1.8} />
                    </div>

                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-[#123B8F] border border-blue-100 whitespace-nowrap">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-800 mb-4 transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom decorative shine line */}
                <div className="w-12 h-1 rounded-full bg-blue-600/10 mt-6 group-hover:w-20 group-hover:bg-blue-gradient transition-all duration-500 relative z-10" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

