"use client";
import React from 'react';
import { motion } from 'motion/react';
import {
  Search,
  ClipboardList,
  Palette,
  Code2,
  CheckSquare,
  Rocket,
  Headphones,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export default function TechWorkflowTimeline() {
  const steps = [
    {
      step: '01',
      title: 'Discover',
      icon: Search,
      tag: 'Requirement Analysis',
      description: 'In-depth stakeholder discovery, architectural discovery, and identifying user personas and system goals.'
    },
    {
      step: '02',
      title: 'Planning',
      icon: ClipboardList,
      tag: 'Tech Stack & Blueprint',
      description: 'Selecting the optimal tech stack, designing database schemas, defining REST/GraphQL APIs, and creating sprint roadmaps.'
    },
    {
      step: '03',
      title: 'Design',
      icon: Palette,
      tag: 'UI/UX & Prototyping',
      description: 'Crafting responsive Figma wireframes, interactive design tokens, accessibility HIG audits, and premium SaaS UI aesthetics.'
    },
    {
      step: '04',
      title: 'Development',
      icon: Code2,
      tag: 'Agile Engineering',
      description: 'Writing strict TypeScript, modular React/Vue components, containerized microservices, and secure OAuth/JWT APIs.'
    },
    {
      step: '05',
      title: 'Testing',
      icon: CheckSquare,
      tag: 'QA & Automation',
      description: 'Automated end-to-end Cypress & Playwright testing, security vulnerability scans, and 60 FPS performance profiling.'
    },
    {
      step: '06',
      title: 'Deployment',
      icon: Rocket,
      tag: 'CI/CD & Multi-Cloud',
      description: 'Zero-downtime Kubernetes deployments, AWS/GCP cloud orchestration, edge CDN caching, and automated SSL provisioning.'
    },
    {
      step: '07',
      title: 'Support',
      icon: Headphones,
      tag: '24/7 SLA & Monitoring',
      description: 'Real-time telemetry, automated error alerting, continuous security patching, and 24/7 global SLA engineer support.'
    }
  ];

  return (
    <section className="section-spacing px-6 lg:px-12 bg-white relative overflow-hidden border-b border-[rgba(41,98,255,0.08)]">
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#2962FF]/5 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 text-blue-600 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4"
          >
            <Sparkles size={15} />
            <span>End-to-End Engineering</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
          >
            Our Proven <span className="text-blue-600">Development Workflow</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed"
          >
            From concept to production scale, we execute a disciplined 7-stage engineering lifecycle designed for transparency and zero risk.
          </motion.p>
        </div>

        {/* 7-Step Horizontal Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative rounded-[28px] p-8 bg-slate-50 border border-[rgba(41,98,255,0.12)] shadow-[0_10px_35px_rgba(8,28,70,0.04)] hover:shadow-[0_20px_50px_rgba(41,98,255,0.15)] hover:-translate-y-2 hover:border-blue-600/40 transition-all duration-400 flex flex-col justify-between"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-blue-600/15 flex items-center justify-center text-slate-800 group-hover:bg-slate-800 group-hover:text-white transition-all duration-300 shadow-sm">
                      <Icon size={26} />
                    </div>
                    <span className="text-2xl font-black font-heading text-blue-600/30 group-hover:text-blue-600 transition-colors">
                      #{step.step}
                    </span>
                  </div>

                  {/* Tag */}
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-2">
                    {step.tag}
                  </span>

                  {/* Title */}
                  <h3 className="text-2xl font-black text-slate-800 font-heading mb-3 group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h3>

                  {/* Desc */}
                  <p className="text-sm text-slate-500 leading-relaxed mb-6 font-normal">
                    {step.description}
                  </p>
                </div>

                {/* Footer Check */}
                <div className="pt-4 border-t border-[rgba(41,98,255,0.08)] flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Stage {step.step} of 07
                  </span>
                  <CheckCircle2 size={16} className="text-blue-600" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
