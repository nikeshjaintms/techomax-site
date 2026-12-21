"use client";
import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Layers, Globe, Server, Cpu, CheckCircle2 } from 'lucide-react';

export default function TechOverviewSection() {
  const pillars = [
    {
      icon: Zap,
      title: 'Ultra-Low Latency & High Speed',
      description:
        'We engineer frontend and backend pipelines optimized for sub-millisecond response times, edge caching, and seamless high-load concurrency.',
      metric: '< 100ms API Response'
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise-Grade Security',
      description:
        'Built-in Identity & Access Management (IAM), OAuth2/JWT tokenization, end-to-end data encryption, and stringent compliance with ISO 27001 standards.',
      metric: 'Zero Trust Security'
    },
    {
      icon: Layers,
      title: 'Scalable Microservices',
      description:
        'Containerized architectures using Docker and Kubernetes that scale horizontally without single points of failure across multi-cloud environments.',
      metric: 'Infinite Scalability'
    },
    {
      icon: Globe,
      title: 'Cross-Platform & Global Support',
      description:
        'Consistent digital experiences across iOS, Android, Web, and Cloud, backed by 24/7 global SLA support in USA, India, Australia, and Dubai.',
      metric: 'Global SLA Support'
    }
  ];

  return (
    <section className="section-spacing px-6 lg:px-12 bg-white relative overflow-hidden border-b border-[rgba(41,98,255,0.08)]">
      {/* Background Decorative Mesh */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#2962FF]/5 to-transparent rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#60A5FA]/10 to-transparent rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 text-blue-600 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4"
          >
            <Cpu size={15} />
            <span>Technology Overview</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
          >
            Built for <span className="text-blue-600">Enterprise Scale</span> & Next-Gen Innovation
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-base sm:text-lg text-slate-500 leading-relaxed font-normal"
          >
            At Techomax Solution, we do not just write code—we architect robust, future-proof digital foundations. By bridging time-tested languages with modern cloud-native ecosystems, we ensure your software remains agile, secure, and ready for exponential growth.
          </motion.p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group p-8 rounded-[28px] bg-white border border-[rgba(41,98,255,0.12)] shadow-[0_10px_35px_rgba(41,98,255,0.04)] hover:shadow-[0_20px_50px_rgba(41,98,255,0.12)] hover:-translate-y-2 hover:border-blue-600/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2962FF] to-[#1E40AF] text-white flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
                    <Icon size={26} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 font-heading mb-3 group-hover:text-blue-600 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-slate-500 leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[rgba(41,98,255,0.08)] flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    {pillar.metric}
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
