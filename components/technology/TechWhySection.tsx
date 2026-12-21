"use client";
import React from 'react';
import { motion } from 'motion/react';
import {
  Zap,
  ShieldCheck,
  TrendingUp,
  Wrench,
  Rocket,
  Sparkles,
  Globe,
  Award,
  CheckCircle2
} from 'lucide-react';

export default function TechWhySection() {
  const reasons = [
    {
      title: 'Performance',
      description: 'Engineered for sub-100ms API latency, GPU-accelerated frontend rendering, and optimized database indexing.',
      icon: Zap,
      metric: '< 100ms API',
      gradient: 'from-[#2962FF] to-[#1E40AF]'
    },
    {
      title: 'Security',
      description: 'Built-in Identity & Access Management (IAM), OAuth/JWT tokenization, data encryption, and ISO 27001 standards.',
      icon: ShieldCheck,
      metric: 'Zero-Trust Security',
      gradient: 'from-[#10B981] to-[#059669]'
    },
    {
      title: 'Scalability',
      description: 'Horizontal microservices architecture, Docker/Kubernetes container orchestration, and multi-cloud autoscaling.',
      icon: TrendingUp,
      metric: 'Infinite Scale',
      gradient: 'from-[#0284C7] to-[#0369A1]'
    },
    {
      title: 'Maintainability',
      description: 'Strict TypeScript typing, clean semantic HTML5, modular component design, and automated CI/CD testing pipelines.',
      icon: Wrench,
      metric: '99% Code Hygiene',
      gradient: 'from-[#6366F1] to-[#4F46E5]'
    },
    {
      title: 'Speed',
      description: 'Agile methodology combined with modern frameworks like Vue, React, and Flutter for 50% faster Go-To-Market releases.',
      icon: Rocket,
      metric: '50% Faster GTM',
      gradient: 'from-[#F59E0B] to-[#D97706]'
    },
    {
      title: 'Future Ready',
      description: 'Continuous integration of AI/ML predictive analytics, serverless edge lambdas, and GraphQL/REST modern APIs.',
      icon: Sparkles,
      metric: 'AI-Ready Tech',
      gradient: 'from-[#8B5CF6] to-[#6D28D9]'
    },
    {
      title: 'Global Support',
      description: '24/7 dedicated engineering teams supporting clients across USA, India, Australia, and New Zealand.',
      icon: Globe,
      metric: '24/7 Global SLA',
      gradient: 'from-[#EC4899] to-[#BE185D]'
    },
    {
      title: 'Enterprise Grade',
      description: 'Proven reliability for banking, healthcare, eCommerce, and enterprise SaaS with zero single point of failure.',
      icon: Award,
      metric: '99.99% Uptime SLA',
      gradient: 'from-slate-800 to-[#1E3A8A]'
    }
  ];

  return (
    <section className="section-spacing px-6 lg:px-12 bg-slate-50 relative overflow-hidden border-b border-[rgba(41,98,255,0.08)]">
      {/* Background Decorative Graphic */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-600/20 text-blue-600 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 shadow-sm"
          >
            <Award size={15} />
            <span>Why We Choose Our Tech Stack</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
          >
            8 Pillars of <span className="text-blue-600">Enterprise Excellence</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed"
          >
            Every technology in our ecosystem is selected to maximize performance, reinforce security, and accelerate your digital transformation.
          </motion.p>
        </div>

        {/* 8 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative rounded-[28px] p-8 bg-white border border-[rgba(41,98,255,0.12)] shadow-[0_10px_35px_rgba(8,28,70,0.04)] hover:shadow-[0_20px_50px_rgba(41,98,255,0.15)] hover:-translate-y-2 hover:border-blue-600/40 transition-all duration-400 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${reason.gradient} text-white flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={26} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-800 font-heading group-hover:text-blue-600 transition-colors mb-3">
                    {reason.title}
                  </h3>

                  {/* Desc */}
                  <p className="text-sm text-slate-500 leading-relaxed mb-6 font-normal">
                    {reason.description}
                  </p>
                </div>

                {/* Metric Footer */}
                <div className="pt-4 border-t border-[rgba(41,98,255,0.08)] flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    {reason.metric}
                  </span>
                  <CheckCircle2 size={16} className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
