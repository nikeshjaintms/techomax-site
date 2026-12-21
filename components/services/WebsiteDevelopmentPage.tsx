"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

interface WebsiteDevelopmentPageProps {
  onNavigateToContact?: () => void;
  onNavigateToServices?: () => void;
}

const SECTIONS = [
  {
    title: "Ecommerce",
    desc: "We build high-converting ecommerce storefronts and multi-vendor marketplaces engineered for speed, security, and seamless checkout experiences.\n\nBeyond clean code, we align catalog architecture, payment gateways, and analytics with your long-term growth strategy so your online store scales effortlessly.",
    checks: ["Complete Ecommerce Solutions", "Long-term Business Strategy", "High Conversion Checkout", "Multi-Currency & Payment Gateways"],
    image: "/pexels-cottonbro-6804068.jpg",
    align: "left"
  },
  {
    title: "Content Management System (CMS)",
    desc: "Give your marketing and editorial teams complete autonomy without relying on developers for every update. We architect modern, intuitive CMS platforms tailored to your publishing workflows.\n\nEach implementation is structured for clean semantic markup, fast page delivery, and strong organic search performance.",
    checks: ["Full Content Control", "SEO Performance Boost", "Multi-Channel Publishing", "RBAC User Permissions"],
    image: "/content-management-system-strategy-cms-concept.jpg",
    align: "right"
  },
  {
    title: "Customer Relationship Management (CRM)",
    desc: "Manage leads, opportunities, and customer interactions from a single unified platform. We design custom CRM solutions that eliminate operational silos and give sales teams real-time visibility.\n\nBy centralizing customer data and automating routine follow-ups, your teams close deals faster and deliver better retention.",
    checks: ["Lead & Pipeline Management", "Customer Data Centralization", "Sales Productivity Tools", "Real-time Business Insights"],
    image: "/crm-business-company-strategy-marketing-concept.jpg",
    align: "left"
  },
  {
    title: "Enterprise Resource Planning (ERP)",
    desc: "Unify finance, inventory, HR, and operations inside a single cloud-native ERP platform built for real-time visibility across departments.\n\nWe modernize core business workflows with modular architecture and role-based access control so leadership can act on live, accurate data.",
    checks: ["Real-Time Business Visibility", "Integrated Business Processes", "Cloud-Native ERP Architecture", "Custom Module Development"],
    image: "/day-office-travel-agency.jpg",
    align: "right"
  },
  {
    title: "API & Backend",
    desc: "Power web apps, mobile clients, and third-party ecosystems with secure, low-latency REST and GraphQL APIs built for high concurrency.\n\nOur backend engineering includes automated contract testing, containerized deployments on AWS and Azure, and strict authentication guardrails.",
    checks: ["GraphQL & REST API Gateways", "Microservice Architecture", "Cloud-Native Serverless Functions", "Sub-50ms API Latency"],
    image: "/james-harrison-vpOeXr5wmR4-unsplash.jpg",
    align: "left"
  },
  {
    title: "Custom Software Development",
    desc: "From focused internal productivity tools to multi-tenant SaaS platforms, we engineer bespoke software tailored to your exact domain logic and growth roadmap.\n\nBacked by ISO 9001:2015 quality processes, every system is delivered with clean documentation, automated tests, and full IP ownership.",
    checks: ["Bespoke SaaS Portals", "Multi-Tenant Cloud Platforms", "Enterprise Analytics Dashboards", "100% Custom IP Ownership"],
    image: "/thisisengineering-SyRlD4s_amw-unsplash.jpg",
    align: "right"
  }
];

export default function WebsiteDevelopmentPage({
  onNavigateToContact,
  onNavigateToServices
}: WebsiteDevelopmentPageProps) {

  const handleStartProject = () => {
    if (onNavigateToContact) {
      onNavigateToContact();
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-blue-600/20 selection:text-blue-600 overflow-clip">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative flex items-center pt-[112px] pb-[64px] md:pt-[165px] md:pb-[96px] overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#0F172A] to-slate-900" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
        </div>

        <div className="max-w-[1320px] w-full mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col items-start text-white max-w-[800px]">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 text-[13px] font-medium mb-10 text-slate-400 tracking-wide"
            >
              <Link href="/" className="hover:text-white transition-colors cursor-pointer">Home</Link>
              <ChevronRight size={14} className="opacity-60" />
              {onNavigateToServices ? (
                <button onClick={onNavigateToServices} className="hover:text-white transition-colors cursor-pointer">Services</button>
              ) : (
                <Link href="/services" className="hover:text-white transition-colors cursor-pointer">Services</Link>
              )}
              <ChevronRight size={14} className="opacity-60" />
              <span className="text-white font-semibold">Website Development</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-10 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400" />
              <span className="text-[12px] font-bold uppercase tracking-[0.25em] text-blue-400">OUR SERVICES • WEB</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-[72px] font-black font-heading leading-[1.1] tracking-tight text-white mb-6 sm:mb-8"
            >
              Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Development</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-slate-300 leading-relaxed mb-12 max-w-[640px]"
            >
              Techomax Solutions is the best Web Solutions provider company in Gujarat. Our dedicated team of developers create stunning, high-performance websites that drive real business results.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-5"
            >
              <button
                onClick={handleStartProject}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-[15px] shadow-[0_8px_25px_rgba(37,99,235,0.4)] transition-all duration-300 group cursor-pointer border border-blue-500/50"
              >
                <span>Build Your Web Platform</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onNavigateToServices}
                className="px-8 py-4 rounded-xl bg-slate-800/60 hover:bg-slate-700 text-white font-bold text-[15px] border border-slate-600 transition-all cursor-pointer backdrop-blur-sm"
              >
                View All Services
              </button>
            </motion.div>
          </div>
        </div>
      </section>



      {/* ── SERVICE SECTIONS ─────────────────────────────────────────── */}
      <section className="section-spacing-sm">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 space-y-6 md:space-y-10">
          {SECTIONS.map((sec, idx) => {
            const isRight = sec.align === 'right';
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-[32px] border border-slate-200/80 shadow-sm hover:shadow-[0_16px_40px_rgba(8,28,70,0.07)] transition-all duration-300 overflow-hidden"
              >
                {/* Top accent */}
                <div className="h-1 bg-gradient-to-r from-blue-600 to-cyan-400" />

                <div className={`grid grid-cols-1 lg:grid-cols-2 items-center gap-0`}>
                  {/* Image */}
                  <div className={`relative min-h-[300px] sm:min-h-[400px] lg:min-h-[100%] h-full flex items-center justify-center bg-gray-100 order-1 ${isRight ? 'lg:order-2' : 'lg:order-1'}`}>
                    <Image
                      src={sec.image}
                      alt={sec.title}
                      onError={(e) => { e.currentTarget.style.opacity = '0.5'; }}
                      fill
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Content */}
                  <div className={`p-6 sm:p-10 lg:p-14 order-2 ${isRight ? 'lg:order-1' : 'lg:order-2'}`}>
                    <h2 className="text-2xl md:text-3xl font-black font-heading text-slate-800 mb-5 leading-tight">{sec.title}</h2>
                    <div className="space-y-3 text-slate-500 text-base leading-relaxed mb-7">
                      {sec.desc.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                      {sec.checks.map((c, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                          <CheckCircle2 size={15} className="text-blue-500 flex-shrink-0" />
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={handleStartProject}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-[0_8px_20px_rgba(37,99,235,0.3)] transition-all duration-300 group cursor-pointer"
                    >
                      <span>Get Started</span>
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── PREMIUM CTA ──────────────────────────────────────────────── */}
      <section className="section-spacing px-6 lg:px-12">
        <div className="max-w-[1000px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-[28px] sm:rounded-[40px] overflow-hidden bg-slate-900 p-7 sm:p-12 md:p-20 text-center border border-slate-800 shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-slate-900 to-slate-900" />
            <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-500/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-cyan-500/20 rounded-full blur-[100px]" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl lg:text-[52px] font-black font-heading text-white mb-6 leading-[1.15]">
                Ready to Build Your<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Dream Website?</span>
              </h2>
              <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-12">
                Partner with Techomax to build high-performance websites, enterprise platforms and cloud-ready web applications.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-5">
                <button
                  onClick={handleStartProject}
                  className="inline-flex items-center gap-3 px-9 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-[15px] shadow-[0_8px_30px_rgba(37,99,235,0.4)] transition-all duration-300 group cursor-pointer border border-blue-500/50"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={onNavigateToServices}
                  className="px-8 py-4 rounded-xl bg-slate-800/60 hover:bg-slate-700 text-white font-bold text-[15px] border border-slate-600 transition-all cursor-pointer backdrop-blur-sm"
                >
                  View All Services
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
