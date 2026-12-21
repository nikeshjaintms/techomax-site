"use client";
import { motion, useReducedMotion } from 'motion/react';
import { ListChecks, FileCog, Handshake, Code2, BadgeCheck } from 'lucide-react';
import SectionTitle from '@/components/common/SectionTitle';

const steps = [
  {
    id: '1',
    title: 'Discover',
    desc: 'Align on business objectives, user journeys, technical constraints, and measurable KPIs.',
    icon: ListChecks,
    position: 'bottom',
  },
  {
    id: '2',
    title: 'Design',
    desc: 'Translate product strategy into intuitive interfaces and resilient system architecture.',
    icon: FileCog,
    position: 'top',
  },
  {
    id: '3',
    title: 'Build',
    desc: 'Engineer clean, modular, and high-performing web, mobile, and AI platforms.',
    icon: Code2,
    position: 'bottom',
  },
  {
    id: '4',
    title: 'Test',
    desc: 'Verify functionality, security, cross-device usability, and load performance.',
    icon: BadgeCheck,
    position: 'top',
  },
  {
    id: '5',
    title: 'Deliver',
    desc: 'Deploy seamlessly to production with ongoing monitoring and iterative growth.',
    icon: Handshake,
    position: 'bottom',
  }
];

export default function ProcessTimeline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section-spacing bg-slate-50 px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden font-sans">

      {/* Subtle aesthetic background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-tech-blue/[0.02] rounded-full blur-[100px] pointer-events-none"></div>

      {/* Massive Background Text matching Services section */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 select-none overflow-hidden">
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
          className="whitespace-nowrap flex items-center justify-center w-full h-full"
        >
          <h2
            className="text-[52px] min-[375px]:text-[64px] sm:text-[110px] md:text-[180px] lg:text-[240px] font-black text-transparent tracking-tighter font-heading opacity-70 md:opacity-100"
            style={{
              WebkitTextStroke: '1.5px rgba(18,59,143,0.15)',
              fontFamily: 'Satoshi, Inter, sans-serif'
            }}
          >
            WORKFLOW
          </h2>
        </motion.div>
      </div>

      <div className="max-w-[1400px] w-full mx-auto relative z-10">

        {/* Section Header */}
        <SectionTitle 
          subtitle="HOW WE WORK"
          title="Our Delivery Process"
          align="center"
        />

        {/* Timeline Container */}
        <div className="relative w-full">

          {/* Mobile Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-10 bottom-24 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#123B8F]/30 via-[#2F6BFF]/40 to-[#123B8F]/30 z-0 pointer-events-none"
          />

          {/* Desktop SVG Zigzag Connecting Line (Updated for 5 steps) */}
          <div className="hidden md:block absolute top-[192px] left-0 w-full h-[96px] z-0 pointer-events-none">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 100">
              <motion.path
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                d="M 100,100 L 300,0 L 500,100 L 700,0 L 900,100"
                fill="none"
                stroke="url(#processLineGrad)"
                strokeWidth="2.5"
              />
              <defs>
                <linearGradient id="processLineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#123B8F" />
                  <stop offset="100%" stopColor="#2F6BFF" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Steps Grid (Now 5 columns) */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-0 relative z-10">
            {steps.map((step, index) => {
              const isTop = step.position === 'top';

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative flex flex-col items-center group cursor-default"
                >

                  {/* Desktop Only: Text Above (Fixed height spacer prevents overlap) */}
                  <div className="hidden md:flex flex-col justify-end h-[140px] w-full px-2 lg:px-4 mb-6 text-center">
                    {isTop && (
                      <div className="transition-transform duration-500 group-hover:-translate-y-2">
                        <h3 className="text-[17px] lg:text-[19px] font-bold text-tech-navy mb-2 lg:mb-3 transition-colors group-hover:text-tech-blue">{step.title}</h3>
                        <p className="text-[#6B7280] text-[13px] lg:text-[14px] leading-relaxed mx-auto max-w-[220px]">{step.desc}</p>
                      </div>
                    )}
                  </div>

                  {/* Circle Node */}
                  <div className={`mx-auto w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white shadow-[0_8px_30px_rgba(18,59,143,0.08)] group-hover:shadow-[0_15px_40px_rgba(18,59,143,0.18)] border-2 border-[rgba(18,59,143,0.06)] group-hover:border-blue-600/30 flex items-center justify-center text-[#123B8F] relative z-10 transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105 ${isTop ? 'md:mt-0' : 'md:mt-[96px]'}`}>

                    {/* Number Badge */}
                    <div className="absolute -top-1 -left-1 w-7 h-7 lg:w-8 lg:h-8 bg-blue-gradient text-white rounded-full flex items-center justify-center font-bold text-xs lg:text-sm z-20 shadow-lg shadow-[#2F6BFF]/30 border-2 border-white transition-transform duration-500 group-hover:scale-110">
                      {step.id}
                    </div>

                    {/* Icon */}
                    <step.icon className="w-8 h-8 lg:w-9 lg:h-9 text-[#123B8F] group-hover:text-[#FF8C2A] transition-colors duration-500" strokeWidth={1.5} />
                  </div>

                  {/* Desktop Only: Text Below (Fixed height spacer prevents cutoff) */}
                  <div className="hidden md:block h-[140px] w-full px-2 lg:px-4 mt-8 text-center">
                    {!isTop && (
                      <div className="transition-transform duration-500 group-hover:-translate-y-2">
                        <h3 className="text-[17px] lg:text-[19px] font-bold text-tech-navy mb-2 lg:mb-3 transition-colors group-hover:text-tech-blue">{step.title}</h3>
                        <p className="text-[#6B7280] text-[13px] lg:text-[14px] leading-relaxed mx-auto max-w-[220px]">{step.desc}</p>
                      </div>
                    )}
                  </div>

                  {/* Mobile Only Text (Always below the circle) */}
                  <div className="md:hidden text-center mt-5 px-4 bg-slate-50/90 backdrop-blur-[2px] rounded-xl py-2 relative z-10">
                    <h3 className="text-xl font-bold text-tech-navy mb-2">{step.title}</h3>
                    <p className="text-[#6B7280] text-[15px] leading-relaxed max-w-xs mx-auto">{step.desc}</p>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
