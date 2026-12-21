"use client";
import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Trophy, Clock, CheckCircle, Users, Briefcase } from 'lucide-react';

const stats = [
  { label: "Years Experience", number: 15, suffix: "+", icon: Clock },
  { label: "Projects Delivered", number: 540, suffix: "+", icon: CheckCircle },
  { label: "Global Clients", number: 245, suffix: "+", icon: Users },
  { label: "Senior Engineers", number: 88, suffix: "+", icon: Briefcase },
];

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000; // ms
    const increment = Math.max(1, Math.floor(target / (duration / 16)));
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-black text-5xl sm:text-6xl text-[#111827] font-heading tracking-tight">
      {count}{suffix}
    </span>
  );
}

export default function CompanyAchievements() {
  return (
    <section className="section-spacing px-6 lg:px-12 relative bg-slate-50 overflow-hidden">
      {/* Abstract vector glowing lines connecting the cubes */}
      <div className="absolute inset-0 bg-blueprint-lines opacity-50 pointer-events-none" />

      {/* SVG Connecting Glowing Lines */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1200 400" fill="none">
          <path d="M 150 200 Q 450 100 750 200 T 1050 200" stroke="#2962FF" strokeWidth="2" strokeDasharray="6 6" />
        </svg>
      </div>

      <div className="max-w-[1320px] mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="section-subtitle justify-center">
            <Trophy size={16} />
            <span>Proven Excellence</span>
          </div>
          <h2 className="section-title">
            Numbers That Speak <br />
            <span className="text-blue-600">For Our Reputation</span>
          </h2>
          <p className="mt-4 text-lg text-[#6B7280]">
            Over 15 years of architectural mastery, powering mission-critical platforms across North America, Europe, and Asia.
          </p>
        </div>

        {/* 4 Floating Glass Cubes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="group relative glass-card p-8 sm:p-10 rounded-[32px] border border-[rgba(41,98,255,0.12)] text-center transition-all duration-500 hover:-translate-y-3 hover:border-blue-600/50 hover:shadow-[0_25px_60px_rgba(41,98,255,0.2)] flex flex-col items-center justify-center min-h-[240px]"
              >
                {/* Glowing Top Ring Accent */}
                <div className="w-14 h-14 rounded-[20px] bg-blue-600/10 border border-blue-600/20 flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                  <Icon size={26} className="stroke-[1.75]" />
                </div>

                <div className="mb-2">
                  <CountUpNumber target={stat.number} suffix={stat.suffix} />
                </div>

                <p className="text-sm font-bold text-[#6B7280] uppercase tracking-wider font-sans">
                  {stat.label}
                </p>

                {/* Cube reflection beam */}
                <div className="absolute inset-0 rounded-[32px] bg-gradient-to-tr from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
