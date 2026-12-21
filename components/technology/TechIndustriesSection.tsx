"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CreditCard,
  HeartPulse,
  ShoppingCart,
  Layers,
  Truck,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';

interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  icon: React.FC<{ size?: number; className?: string }>;
  stack: string[];
  compliance: string;
  seoContent: string;
  highlights: string[];
  metric: string;
  badgeColor: string;
}

const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'fintech',
    name: 'FinTech & Banking',
    tagline: 'High-Frequency Trading & Zero-Trust Security',
    icon: CreditCard,
    stack: ['Java / Spring Boot', 'Kubernetes K8s', 'PostgreSQL ACID', 'AWS KMS & HSM'],
    compliance: 'PCI-DSS Level 1 • SOX • ISO 27001',
    seoContent:
      'We architect high-concurrency financial platforms with sub-millisecond transaction engines, immutable blockchain ledger trails, and biometric multi-factor authentication for neo-banks and investment funds.',
    highlights: [
      'Sub-millisecond low-latency order matching engines',
      'Automated anti-money laundering (AML) ML fraud guards',
      'Zero-trust cryptographic API encryption & HSM storage'
    ],
    metric: '10,000+ TPS Velocity',
    badgeColor: 'from-[#1E40AF] to-[#2F6BFF]'
  },
  {
    id: 'healthcare',
    name: 'Healthcare & HealthTech',
    tagline: 'HIPAA Compliant Telemedicine & EHR Systems',
    icon: HeartPulse,
    stack: ['Python FastAPI', 'React Native', 'Google Cloud Health', 'FHIR / HL7'],
    compliance: 'HIPAA Compliant • HITECH • FDA Class II',
    seoContent:
      'We engineer interoperable Electronic Health Record (EHR) integrations, secure telemedicine video streaming, and AI-assisted radiological imaging pipelines that protect sensitive patient telemetry.',
    highlights: [
      'FHIR & HL7 interoperable medical record pipelines',
      'Encrypted WebRTC telehealth video consultations',
      'AI-assisted clinical trial & diagnostics predictive models'
    ],
    metric: '100% HIPAA Compliance',
    badgeColor: 'from-[#059669] to-[#10B981]'
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce & Retail',
    tagline: 'Headless Commerce & Omnichannel Conversion',
    icon: ShoppingCart,
    stack: ['React / Next.js', 'Node.js Microservices', 'Shopify Plus API', 'Redis Cache'],
    compliance: 'PCI-DSS Commerce • GDPR • CCPA',
    seoContent:
      'Our headless e-commerce architectures decouple custom React/Vue frontend storefronts from scalable backend inventory engines, delivering sub-second page loads and seamless flash-sale concurrency.',
    highlights: [
      'Headless GraphQL storefronts with sub-second LCP',
      'Automated dynamic pricing & personalized recommendation AI',
      'Multi-warehouse real-time inventory synchronization'
    ],
    metric: '3.8x Conversion Lift',
    badgeColor: 'from-[#D97706] to-[#F59E0B]'
  },
  {
    id: 'saas',
    name: 'Enterprise SaaS',
    tagline: 'Multi-Tenant Cloud Native SaaS Platforms',
    icon: Layers,
    stack: ['React / TypeScript', 'Node.js / NestJS', 'Docker & Kubernetes', 'Stripe Billing'],
    compliance: 'SOC2 Type II • GDPR • Multi-Region',
    seoContent:
      'We build multi-tenant SaaS applications with automated subscription billing, role-based access control (RBAC), and isolated database schemas that scale effortlessly from MVP to 100,000+ enterprise seats.',
    highlights: [
      'Isolated tenant schemas & zero-data-leakage architecture',
      'Automated Stripe / Chargebee usage billing integration',
      'Granular RBAC & SAML / SSO enterprise authentication'
    ],
    metric: '99.99% Uptime SLA',
    badgeColor: 'from-[#7C3AED] to-[#9333EA]'
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    tagline: 'IoT Fleet Telematics & Route Optimization ML',
    icon: Truck,
    stack: ['Python ML', 'Flutter Mobile', 'AWS IoT Core', 'MongoDB Sharded'],
    compliance: 'ISO 9001 • EDIFACT • GPS Tracking SLA',
    seoContent:
      'Our logistics engineering combines AWS IoT GPS telemetry with Python route-optimization algorithms to track global shipments, forecast delivery ETA, and automate warehouse dispatching.',
    highlights: [
      'Real-time IoT geofencing & cold-chain sensor monitoring',
      'AI-powered dynamic last-mile delivery route optimization',
      'Automated EDIFACT & customs clearance document parsing'
    ],
    metric: '28% Fuel & Time Saved',
    badgeColor: 'from-[#0284C7] to-[#0369A1]'
  },
  {
    id: 'proptech',
    name: 'Real Estate & PropTech',
    tagline: 'Spatial AR Tours & Smart Building IoT Control',
    icon: Building2,
    stack: ['React Native AR', 'Node.js / Express', 'PostgreSQL GIS', 'Matterport API'],
    compliance: 'RESO Web API • GDPR • Smart Home SEC',
    seoContent:
      'We innovate real estate software with spatial AR 3D virtual walkthroughs, GIS spatial mapping for property valuation, and IoT smart-building automation for enterprise property managers.',
    highlights: [
      'Interactive 3D AR/VR virtual property walkthroughs',
      'GIS spatial mapping & algorithmic property valuation ML',
      'Smart-building HVAC & access-control IoT dashboards'
    ],
    metric: '45% Faster Leasing',
    badgeColor: 'from-slate-800 to-[#2F6BFF]'
  }
];

export default function TechIndustriesSection() {
  const [activeTab, setActiveTab] = useState<string>('fintech');

  const activeIndustry = INDUSTRIES_DATA.find((item) => item.id === activeTab) || INDUSTRIES_DATA[0];

  return (
    <section id="industry-technologies" className="section-spacing px-6 lg:px-12 bg-slate-50 relative overflow-hidden border-b border-[rgba(47,107,255,0.08)]">
      {/* Decorative Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-gradient-to-l from-[#2F6BFF]/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4"
          >
            <Building2 size={14} />
            <span>INDUSTRY-SPECIFIC ARCHITECTURES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
          >
            Tailored Stack for <span className="bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] bg-clip-text text-transparent">Key Industries</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed"
          >
            We customize our technology selections to meet strict regulatory compliance, concurrency demands, and domain workflows across major industries.
          </motion.p>
        </div>

        {/* Industry Navigation Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-12">
          {INDUSTRIES_DATA.map((ind) => {
            const Icon = ind.icon;
            const isSelected = activeTab === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveTab(ind.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all duration-300 group ${
                  isSelected
                    ? 'bg-slate-800 text-white border-slate-800 shadow-lg scale-105'
                    : 'bg-white text-slate-800 border-[rgba(47,107,255,0.15)] hover:border-blue-600/50 hover:bg-[#F7FAFF]'
                }`}
              >
                <Icon
                  size={24}
                  className={`mb-2 transition-transform duration-300 group-hover:scale-110 ${
                    isSelected ? 'text-[#3CCBFF]' : 'text-blue-600'
                  }`}
                />
                <span className="text-xs font-bold font-heading">{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Showcase Panel (Glassmorphic) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndustry.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="rounded-[32px] bg-white border border-[rgba(47,107,255,0.15)] shadow-2xl p-8 md:p-12 overflow-hidden relative"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Details */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-800 text-white text-xs font-bold uppercase tracking-wider mb-3">
                    <ShieldCheck size={14} className="text-[#3CCBFF]" />
                    <span>{activeIndustry.compliance}</span>
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 font-heading">
                    {activeIndustry.name}
                  </h3>
                  <p className="text-sm sm:text-base font-bold text-blue-600 mt-1">
                    {activeIndustry.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                  {activeIndustry.seoContent}
                </p>

                {/* Highlights */}
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    Domain Engineering Capabilities
                  </div>
                  <ul className="space-y-2.5">
                    {activeIndustry.highlights.map((hItem, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
                        <CheckCircle2 size={18} className="text-[#10B981] shrink-0 mt-0.5" />
                        <span>{hItem}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Recommended Tech Stack & Metric Box */}
              <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
                {/* Stack Box */}
                <div className="p-7 rounded-3xl bg-slate-800 text-white relative overflow-hidden shadow-lg">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

                  <div className="text-xs font-bold uppercase tracking-wider text-[#3CCBFF] mb-4">
                    Recommended Core Stack
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {activeIndustry.stack.map((techItem, tIdx) => (
                      <div
                        key={tIdx}
                        className="p-3 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-white flex items-center gap-2"
                      >
                        <Zap size={14} className="text-[#3CCBFF] shrink-0" />
                        <span>{techItem}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                    <span className="text-xs text-[#93C5FD]">Target Benchmark</span>
                    <span className="text-sm font-black px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] text-white shadow">
                      {activeIndustry.metric}
                    </span>
                  </div>
                </div>

                {/* Contact Consultation CTA for this industry */}
                <div className="p-6 rounded-3xl bg-[#F7FAFF] border border-[rgba(47,107,255,0.15)] flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-slate-800 font-heading">
                      Building in {activeIndustry.name}?
                    </div>
                    <div className="text-xs text-slate-500">
                      Speak with our regulatory compliance and architecture specialists.
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="p-3 rounded-2xl bg-slate-800 text-white hover:bg-blue-600 transition-colors shrink-0"
                  >
                    <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
