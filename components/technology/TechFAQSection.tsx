"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Sparkles, ShieldCheck, MessageSquare } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  badge: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    question: 'How do you choose the right tech stack for my project?',
    badge: 'Architecture Selection',
    answer:
      'Our solutions architects conduct a rigorous 360-degree technical assessment evaluating five core criteria: 1) Concurrency & scale requirements, 2) Target device ecosystems, 3) Regulatory & data residency compliance (HIPAA, PCI-DSS, GDPR), 4) Go-to-market timeline, and 5) Long-term maintenance and team hiring elasticity. For example, high-frequency financial platforms receive Java/Spring Boot + Kubernetes, while rapid cross-platform MVPs leverage Flutter or Next.js.'
  },
  {
    question: 'Should I build native (iOS/Android) or cross-platform (Flutter/React Native)?',
    badge: 'Mobile Strategy',
    answer:
      'We recommend Cross-Platform (Flutter or React Native) for 80% of enterprise mobile applications because it delivers 60 FPS fluid rendering, single-codebase maintenance, and up to 50% faster time-to-market without sacrificing native UI quality. However, we advise Native Swift / Kotlin development when your application requires intensive hardware sensor manipulation, custom Bluetooth/IoT streaming, or complex low-level background execution.'
  },
  {
    question: 'How do you ensure enterprise security and data privacy?',
    badge: 'Security & Compliance',
    answer:
      'We embed zero-trust DevSecOps security across every layer of the architecture. Our practices include: automated static/dynamic vulnerability scanning in CI/CD pipelines, cryptographic data encryption at rest (AES-256) and in transit (TLS 1.3), OAuth2/OIDC biometric authentication, AWS KMS/HSM key management, and strict compliance alignment with ISO 27001, SOC2 Type II, HIPAA, and PCI-DSS standards.'
  },
  {
    question: 'What is the typical turnaround time for an MVP vs. enterprise app?',
    badge: 'Delivery Timeline',
    answer:
      'A production-grade Minimum Viable Product (MVP) typically takes 8 to 12 weeks from initial architecture discovery to app store or cloud deployment, leveraging reusable component libraries and automated CI/CD pipelines. A full-scale enterprise transformation or multi-region SaaS platform generally takes 4 to 6 months, delivered in 2-week Agile sprints with continuous staging demos and transparent burn-down tracking.'
  },
  {
    question: 'Can you migrate our legacy application to modern cloud architecture?',
    badge: 'Cloud Modernization',
    answer:
      'Yes. We specialize in zero-downtime legacy modernization using the Strangler Fig pattern. Instead of risky big-bang rewrites, we systematically decouple monolithic applications into containerized microservices (Docker/Kubernetes on AWS or GCP), migrate legacy SQL schemas to scalable cloud databases with zero data loss, and implement automated rollback safety guards.'
  }
];

export default function TechFAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="technology-faq" className="section-spacing px-6 lg:px-12 bg-white relative overflow-hidden border-b border-[rgba(47,107,255,0.08)]">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#2F6BFF]/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1040px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4"
          >
            <HelpCircle size={14} />
            <span>EXPERT ANSWERS & GUIDANCE</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
          >
            Frequently Asked <span className="bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] bg-clip-text text-transparent">Technology Questions</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed"
          >
            Get clarity on our technology selection criteria, enterprise security safeguards, and migration methodologies.
          </motion.p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.07 }}
                className={`rounded-[24px] border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#F7FAFF] border-blue-600/30 shadow-lg'
                    : 'bg-white border-[rgba(47,107,255,0.15)] hover:border-blue-600/40 hover:bg-slate-50/50'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-6 md:p-7 flex items-center justify-between gap-4 text-left transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-slate-800 text-white text-[10px] font-bold uppercase tracking-wider shrink-0">
                      {item.badge}
                    </span>
                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-800 font-heading">
                      {item.question}
                    </h3>
                  </div>

                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-slate-800 text-white rotate-180'
                        : 'bg-slate-50 text-slate-800'
                    }`}
                  >
                    <ChevronDown size={20} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 md:px-7 pb-7 pt-2 text-sm sm:text-base text-slate-500 leading-relaxed border-t border-[rgba(47,107,255,0.08)]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Callout Box */}
        <div className="mt-12 p-8 rounded-[28px] bg-gradient-to-r from-slate-800 via-[#0F2962] to-slate-800 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-[#3CCBFF] shrink-0">
              <MessageSquare size={24} />
            </div>
            <div>
              <div className="text-lg font-bold text-white font-heading">
                Have a specialized technical requirement?
              </div>
              <div className="text-xs sm:text-sm text-[#93C5FD]">
                Speak directly with our Chief Technology Architect for custom consultations.
              </div>
            </div>
          </div>
          <a
            href="#contact"
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] text-white font-bold text-sm hover:scale-105 transition-all shadow-lg shrink-0 relative z-10"
          >
            Talk to an Architect
          </a>
        </div>
      </div>
    </section>
  );
}
