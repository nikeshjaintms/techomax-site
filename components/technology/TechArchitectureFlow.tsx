"use client";
import React from 'react';
import { motion } from 'motion/react';
import {
  Layout,
  Server,
  Database,
  Cloud,
  ShieldAlert,
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  Zap,
  Activity,
  Cpu
} from 'lucide-react';

export default function TechArchitectureFlow() {
  const architectureLayers = [
    {
      step: '01',
      title: 'Frontend & Edge Layer',
      subtitle: 'Client Touchpoints & SPA Delivery',
      icon: Layout,
      technologies: ['React JS', 'Vue.js', 'Angular JS', 'HTML5 & CSS3', 'Flutter & iOS/Android'],
      description: 'Distributed CDN edge rendering with sub-100ms time-to-interactive, Web Vitals optimization, and offline caching.',
      accentColor: 'from-[#2962FF] to-[#3B82F6]'
    },
    {
      step: '02',
      title: 'API Gateway & Security',
      subtitle: 'Identity & Access Management (IAM)',
      icon: ShieldCheck,
      technologies: ['RESTful APIs', 'OAuth2 / JWT Tokenization', 'Rate Limiting', 'End-to-End TLS 1.3'],
      description: 'Strict authentication, role-based IAM policies, rate-limiting, and request validation before traffic reaches the core.',
      accentColor: 'from-[#10B981] to-[#059669]'
    },
    {
      step: '03',
      title: 'Microservices Backend Core',
      subtitle: 'High-Concurrency Business Logic',
      icon: Server,
      technologies: ['Laravel PHP', 'Node.js Async', 'Java Spring Boot', 'Python AI Pipelines', '.NET Core'],
      description: 'Containerized microservices running with zero single point of failure, automated failover, and high-speed REST APIs.',
      accentColor: 'from-[#0284C7] to-[#0369A1]'
    },
    {
      step: '04',
      title: 'Distributed Database Layer',
      subtitle: 'ACID & Real-Time Data Storage',
      icon: Database,
      technologies: ['MySQL Relational', 'Firebase Realtime', 'MongoDB Document Store', 'PostgreSQL JSONB'],
      description: 'Multi-master replication, automated backup snapshots, sharding, and real-time synchronization across regions.',
      accentColor: 'from-[#9333EA] to-[#7C3AED]'
    },
    {
      step: '05',
      title: 'Global Cloud Infrastructure',
      subtitle: 'AWS & Google Cloud Multi-Region',
      icon: Cloud,
      technologies: ['Amazon Web Services', 'Google Cloud Platform', 'Kubernetes EKS/GKE', 'Serverless Lambdas'],
      description: 'Enterprise cloud orchestration, automated autoscaling, 99.995% SLA guarantee, and global content delivery networks.',
      accentColor: 'from-slate-800 to-[#1E3A8A]'
    }
  ];

  return (
    <section id="architecture" className="section-spacing px-6 lg:px-12 bg-slate-50 text-slate-800 relative overflow-hidden">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Floating Network Particles */}
      <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-gradient-to-tr from-[#2962FF]/25 to-transparent rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-gradient-to-br from-[#60A5FA]/20 to-transparent rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-white/15 text-[#60A5FA] text-xs sm:text-sm font-bold uppercase tracking-wider mb-4"
          >
            <Activity size={15} />
            <span>Enterprise Architecture Flow</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
          >
            How Our <span className="text-[#60A5FA]">Technology Stack</span> Connects
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-[#CBD5E1] leading-relaxed"
          >
            A high-velocity, zero-single-point-of-failure data pipeline engineered to handle millions of requests with enterprise security and sub-millisecond response times.
          </motion.p>
        </div>

        {/* 5-Step Vertical / Responsive Flow with Animated Connection Lines */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Connecting Pulse Line for desktop */}
          <div className="absolute left-1/2 -translate-x-1/2 top-10 bottom-10 w-1 bg-gradient-to-b from-[#2962FF] via-[#60A5FA] to-[#9333EA] hidden lg:block opacity-30" />

          <div className="space-y-12 relative z-10">
            {architectureLayers.map((layer, idx) => {
              const Icon = layer.icon;
              const isEven = idx % 2 === 1;

              return (
                <div key={layer.step} className="relative">
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className={`flex flex-col lg:flex-row items-center gap-8 ${
                      isEven ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Card Container */}
                    <div className="w-full lg:w-[46%] group">
                      <div className="rounded-[28px] p-8 bg-white border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-2xl hover:border-[#60A5FA] hover:bg-white transition-all duration-400">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-5">
                          <div className="flex items-center gap-3.5">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2962FF] to-[#1E40AF] text-slate-800 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                              <Icon size={24} />
                            </div>
                            <div>
                              <div className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                                Layer {layer.step}
                              </div>
                              <h3 className="text-xl font-bold text-slate-800 font-heading">
                                {layer.title}
                              </h3>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-[#CBD5E1] leading-relaxed mb-6">
                          {layer.description}
                        </p>

                        {/* Tech pills */}
                        <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200">
                          {layer.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-lg bg-white border border-white/15 text-xs font-semibold text-[#E2E8F0]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Center Animated Node for Desktop */}
                    <div className="hidden lg:flex w-[8%] justify-center relative">
                      <motion.div
                        animate={{ scale: [1, 1.25, 1], boxShadow: ['0 0 10px #60A5FA', '0 0 25px #60A5FA', '0 0 10px #60A5FA'] }}
                        transition={{ duration: 3, repeat: Infinity, delay: idx * 0.5 }}
                        className="w-10 h-10 rounded-full bg-slate-50 border-2 border-[#60A5FA] flex items-center justify-center text-xs font-black text-slate-800 shadow-[0_0_15px_#60A5FA]"
                      >
                        {layer.step}
                      </motion.div>
                    </div>

                    {/* Empty placeholder on opposite side for desktop balance */}
                    <div className="hidden lg:block lg:w-[46%]" />
                  </motion.div>

                  {/* Arrow for mobile between cards */}
                  {idx < architectureLayers.length - 1 && (
                    <div className="flex lg:hidden justify-center my-4">
                      <motion.div
                        animate={{ y: [0, 6, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#60A5FA]"
                      >
                        <ArrowDown size={20} />
                      </motion.div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
