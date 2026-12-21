"use client";
import { motion } from 'motion/react';
import { Cpu, Building2, Cloud, Smartphone, Palette, Zap, ArrowUpRight } from 'lucide-react';

const whyCards = [
  {
    icon: Cpu,
    title: "AI Solutions",
    subtitle: "Generative AI & LLMs",
    description: "Custom autonomous AI agents, machine learning pipelines, and intelligent neural search tailored for enterprise workflows.",
    accent: "from-[#2962FF] to-[#6EA8FF]"
  },
  {
    icon: Building2,
    title: "Enterprise Software",
    subtitle: "High-Throughput Systems",
    description: "Resilient microservices, custom ERP platforms, and fault-tolerant software architectures built for hyper-scale.",
    accent: "from-[#2962FF] to-[#3B82F6]"
  },
  {
    icon: Cloud,
    title: "Cloud Development",
    subtitle: "AWS, Azure & DevOps",
    description: "Cloud-native serverless deployments, CI/CD automated pipelines, infrastructure as code, and multi-region failovers.",
    accent: "from-[#0284C7] to-[#38BDF8]"
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    subtitle: "iOS & Android Mastery",
    description: "Ultra-responsive Flutter and React Native apps offering 60fps native performance and sleek fluid interactions.",
    accent: "from-[#2962FF] to-[#818CF8]"
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    subtitle: "Stripe & Linear Inspired",
    description: "Luxury digital experiences, micro-interactions, cohesive component libraries, and minimal design systems.",
    accent: "from-[#6366F1] to-[#A855F7]"
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    subtitle: "End-to-End Modernization",
    description: "Legacy code refactoring, cloud migration, process automation, and rapid prototyping to keep you ahead of competitors.",
    accent: "from-[#2962FF] to-[#2563EB]"
  }
];

export default function WhyChooseTechomax() {
  return (
    <section className="section-spacing px-6 lg:px-12 relative bg-slate-50 overflow-hidden">
      <div className="absolute inset-0 bg-blueprint-lines opacity-40 pointer-events-none" />

      <div className="max-w-[1320px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="section-subtitle justify-center">
            <Zap size={16} />
            <span>Core Competencies</span>
          </div>
          <h2 className="section-title">
            Why Ambitious Brands <br />
            <span className="text-blue-600">Choose Techomax</span>
          </h2>
          <p className="mt-4 text-lg text-[#6B7280]">
            We combine high-level architectural discipline with minimalist design perfection to craft digital products that redefine industries.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyCards.map((card, idx) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative rounded-[26px] p-8 glass-card border border-[rgba(41,98,255,0.08)] transition-all duration-500 hover:rotate-1 hover:-translate-y-2 hover:border-blue-600/50 hover:shadow-[0_20px_50px_rgba(41,98,255,0.16)] flex flex-col justify-between"
              >
                {/* Gradient Border Accent on Hover */}
                <div className="absolute inset-0 rounded-[26px] bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 p-[1.5px]" style={{
                  backgroundImage: 'linear-gradient(135deg, rgba(41,98,255,0.4), rgba(110,168,255,0.4))'
                }} />

                <div>
                  {/* Card Header Icon & Arrow */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 rounded-[20px] bg-blue-600/10 border border-blue-600/15 flex items-center justify-center text-blue-600 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                      <Icon size={26} className="stroke-[1.75]" />
                    </div>

                    <div className="w-9 h-9 rounded-full bg-white/80 border border-[rgba(41,98,255,0.12)] flex items-center justify-center text-[#6B7280] group-hover:text-blue-600 group-hover:border-blue-600/30 transition-all duration-300">
                      <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>

                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
                    {card.subtitle}
                  </p>
                  <h3 className="text-2xl font-bold text-[#111827] font-heading mb-4 group-hover:text-blue-600 transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-[#6B7280] text-base leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                {/* Subtle Hover Bar */}
                <div className="mt-8 pt-6 border-t border-[rgba(41,98,255,0.06)] flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>ENGINEERING EXCELLENCE</span>
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
