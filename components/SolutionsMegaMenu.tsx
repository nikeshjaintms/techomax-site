"use client";
import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface SolutionsMegaMenuProps {
  onSelectSolution: (page: string) => void;
  onClose: () => void;
}

export default function SolutionsMegaMenu({
  onSelectSolution,
  onClose,
}: SolutionsMegaMenuProps) {
  const industries = [
    {
      title: 'Healthcare',
      page: '/industries/healthcare',
      items: ['Telemedicine Apps', 'EHR Systems', 'Patient Portals', 'Medical Billing']
    },
    {
      title: 'FinTech',
      page: '/industries/fintech',
      items: ['Mobile Banking', 'Payment Gateways', 'Blockchain Solutions', 'Trading Platforms']
    },
    {
      title: 'Education & E-Learning',
      page: '/industries/education',
      items: ['LMS Development', 'Virtual Classrooms', 'Student Portals', 'Educational Apps']
    },
    {
      title: 'Retail & E-Commerce',
      page: '/industries/retail',
      items: ['B2B/B2C Portals', 'Inventory Management', 'POS Systems', 'Shopping Apps']
    },
    {
      title: 'Real Estate',
      page: '/industries/real-estate',
      items: ['Property Management', 'Broker Portals', 'Smart Home Tech', 'Virtual Tours']
    },
    {
      title: 'Logistics',
      page: '/industries/logistics',
      items: ['Fleet Management', 'Supply Chain Solutions', 'Warehouse Management', 'Tracking Apps']
    }
  ];

  const handleItemClick = (page: string) => {
    onSelectSolution(page);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="absolute left-0 right-0 top-full w-full bg-white/95 backdrop-blur-2xl border-t border-b border-[rgba(41,98,255,0.12)] shadow-[0_25px_60px_rgba(8,28,70,0.15)] z-50 overflow-hidden"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch min-h-[400px]">
          {/* Left Side (9 Columns out of 12) */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-8 px-4">
            {industries.map((industry) => (
              <div key={industry.title} className="flex flex-col">
                <button
                  onClick={() => handleItemClick(industry.page)}
                  className="text-left font-bold text-base md:text-lg text-[#111827] hover:text-blue-600 transition-colors mb-3 font-heading"
                >
                  {industry.title}
                </button>
                <ul className="space-y-2">
                  {industry.items.map((item) => (
                    <li key={item}>
                      <button
                        onClick={() => handleItemClick(industry.page)}
                        className="flex items-center gap-2 text-xs md:text-sm font-medium text-slate-500 hover:text-blue-600 hover:translate-x-1 transition-all duration-200 group/item text-left"
                      >
                        <span className="w-1.5 h-1.5 rounded-full border-2 border-blue-600 group-hover/item:bg-blue-600 transition-colors shrink-0" />
                        <span>{item}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Side: Promotional Banner (3 Columns out of 12) */}
          <div className="lg:col-span-3 rounded-[24px] overflow-hidden relative bg-[#0c1e33] p-8 sm:p-9 flex flex-col justify-center shadow-xl min-h-[300px]">
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0B3A82]/80 via-slate-800 to-slate-900" />
            
            <div className="relative z-10 flex flex-col">
              <h4 className="text-xl sm:text-2xl font-bold font-heading text-white leading-snug mb-4">
                Tailored Software<br/>
                Solutions
              </h4>
              
              <p className="text-[13px] text-white/80 leading-relaxed mb-6">
                Custom-built for every business vertical to drive scale and efficiency.
              </p>

              <button
                onClick={() => handleItemClick('/industries')}
                className="w-max px-6 py-3 rounded-lg bg-white text-[#0B3A82] font-bold text-sm shadow-md hover:bg-slate-50 hover:shadow-lg transition-all duration-300 flex items-center gap-2 group"
              >
                <span>All Industries</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
