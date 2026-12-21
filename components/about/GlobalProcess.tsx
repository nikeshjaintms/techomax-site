"use client";
import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Compass, Palette, Code2, CloudUpload, Headphones, ArrowRight, Sparkles } from 'lucide-react';

const steps = [
  {
    num: "01",
    title: "Discover",
    icon: Search,
    summary: "Deep Requirement Analysis",
    details: "We audit your business goals, target audience, legacy infrastructure, and technical requirements to define clear success metrics."
  },
  {
    num: "02",
    title: "Plan",
    icon: Compass,
    summary: "Architectural Roadmap",
    details: "Formulate technical specs, cloud architecture diagrams, microservices boundaries, database schemas, and sprint milestones."
  },
  {
    num: "03",
    title: "Design",
    icon: Palette,
    summary: "Stripe-Level UX/UI",
    details: "Craft high-fidelity Figma prototypes, interactive wireframes, and luxury design systems with micro-interactions."
  },
  {
    num: "04",
    title: "Develop",
    icon: Code2,
    summary: "Agile Clean Coding",
    details: "Engineers craft modular, test-driven React/Next.js/Node code backed by automated CI/CD pipelines and security audits."
  },
  {
    num: "05",
    title: "Deploy",
    icon: CloudUpload,
    summary: "Zero-Downtime Rollout",
    details: "Seamless launch on AWS/Azure/Vercel with load balancing, multi-region CDN edge caching, and real-time monitoring."
  },
  {
    num: "06",
    title: "Support",
    icon: Headphones,
    summary: "24/7 SLA & Optimization",
    details: "Ongoing infrastructure maintenance, security patch updates, performance tuning, and continuous feature expansion."
  }
];

export default function GlobalProcess() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="section-spacing px-6 lg:px-12 relative bg-white overflow-hidden">
      {/* Background blueprint lines */}
      <div className="absolute inset-0 bg-blueprint-lines opacity-40 pointer-events-none" />

      <div className="max-w-[1380px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="section-subtitle justify-center">
            <Sparkles size={16} />
            <span>Execution Framework</span>
          </div>
          <h2 className="section-title">
            Our Precision <span className="text-blue-600">Engineering Process</span>
          </h2>
          <p className="mt-4 text-lg text-[#6B7280]">
            From initial concept discovery to round-the-clock enterprise support, our 6-step methodology guarantees predictable, high-impact outcomes.
          </p>
        </div>

        {/* Horizontal Connector Line (Desktop) */}
        <div className="relative mb-16 hidden lg:block">
          <div className="absolute top-1/2 left-12 right-12 h-[3px] bg-[rgba(41,98,255,0.12)] -translate-y-1/2" />
          
          {/* Animated Glowing Progress Tube */}
          <motion.div
            animate={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute top-1/2 left-12 h-[3px] bg-gradient-to-r from-[#2962FF] via-[#6EA8FF] to-[#2962FF] -translate-y-1/2 shadow-[0_0_12px_#2962FF]"
          />

          {/* 6 Step Nodes */}
          <div className="grid grid-cols-6 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx <= activeStep;
              const isCurrent = idx === activeStep;

              return (
                <div key={step.num} className="flex flex-col items-center">
                  <button
                    onClick={() => setActiveStep(idx)}
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 relative cursor-pointer ${
                      isCurrent
                        ? 'bg-blue-600 text-white shadow-[0_0_25px_rgba(41,98,255,0.5)] scale-110'
                        : isActive
                        ? 'bg-blue-600/10 text-blue-600 border-2 border-blue-600'
                        : 'bg-white text-[#6B7280] border-2 border-[rgba(41,98,255,0.15)] hover:border-blue-600'
                    }`}
                  >
                    <Icon size={24} className={`transition-transform duration-500 ${isCurrent ? 'rotate-12' : ''}`} />
                    {isCurrent && (
                      <span className="absolute -inset-1.5 rounded-full border border-blue-600 animate-ping opacity-75" />
                    )}
                  </button>

                  <span className="mt-3 text-xs font-bold text-blue-600 uppercase tracking-wider">
                    {step.num}
                  </span>
                  <span className={`text-sm font-bold mt-1 font-heading transition-colors ${isCurrent ? 'text-[#111827]' : 'text-[#6B7280]'}`}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Step Active Detail Card */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card p-10 sm:p-12 rounded-[32px] border border-[rgba(41,98,255,0.15)] shadow-[0_20px_50px_rgba(41,98,255,0.08)] max-w-4xl mx-auto text-center relative overflow-hidden"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
            <span>Phase {steps[activeStep].num} of 06</span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-bold text-[#111827] font-heading mb-3">
            {steps[activeStep].title} — <span className="text-blue-600">{steps[activeStep].summary}</span>
          </h3>

          <p className="text-lg text-[#6B7280] leading-relaxed max-w-2xl mx-auto mb-8 font-normal">
            {steps[activeStep].details}
          </p>

          <div className="flex justify-center gap-4">
            <button
              onClick={() => setActiveStep((prev) => (prev === 0 ? steps.length - 1 : prev - 1))}
              className="px-6 py-2.5 rounded-full border border-[rgba(41,98,255,0.2)] text-xs font-bold text-[#111827] hover:bg-blue-600/10 transition-colors"
            >
              Previous Phase
            </button>
            <button
              onClick={() => setActiveStep((prev) => (prev === steps.length - 1 ? 0 : prev + 1))}
              className="btn-primary-luxury text-xs py-2.5 px-6"
            >
              <span>Next Phase</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </motion.div>

        {/* Mobile Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 lg:hidden">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="glass-card p-6 rounded-[24px]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-[16px] bg-blue-600/10 flex items-center justify-center text-blue-600">
                    <Icon size={22} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-blue-600 uppercase">{step.num}</span>
                    <h4 className="text-xl font-bold text-[#111827] font-heading">{step.title}</h4>
                  </div>
                </div>
                <p className="text-sm text-[#6B7280]">{step.details}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
