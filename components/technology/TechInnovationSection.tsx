"use client";
import React from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Bot,
  Lock,
  Cpu,
  Compass,
  Network,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function TechInnovationSection() {
  const innovationItems = [
    {
      name: 'Autonomous AI Agents',
      category: 'Agentic Workflow Engine',
      icon: Bot,
      status: 'Production Ready',
      badge: 'Multi-Agent Systems',
      accent: 'from-[#3CCBFF] to-[#2F6BFF]',
      seoContent:
        'We engineer autonomous AI agents capable of multi-step problem solving, automated API orchestration, and self-correcting code generation for complex enterprise operations.',
      highlights: [
        'LangGraph & CrewAI multi-agent orchestration loops',
        'Automated REST API & database query synthesis',
        'Human-in-the-loop governance & audit trails'
      ],
      metric: '10x Workflow Autonomy'
    },
    {
      name: 'Web3 & Blockchain Ledgers',
      category: 'Decentralized Architecture',
      icon: Network,
      status: 'Production Ready',
      badge: 'Smart Contracts & DApps',
      accent: 'from-[#8B5CF6] to-[#6D28D9]',
      seoContent:
        'We architect immutable smart contracts on Ethereum, Solidity, and Hyperledger Fabric for decentralized supply chain verification, tokenization, and cross-border FinTech settlement.',
      highlights: [
        'Solidity & Rust smart contract security audits',
        'Zero-Knowledge (ZK) rollup scaling integrations',
        'Enterprise permissioned ledger consortiums'
      ],
      metric: 'Zero-Trust Verification'
    },
    {
      name: 'AR / VR Spatial Computing',
      category: 'Immersive Experiences',
      icon: Compass,
      status: 'R&D Labs • Active POCs',
      badge: 'VisionOS & Unity 3D',
      accent: 'from-[#EC4899] to-[#BE185D]',
      seoContent:
        'Our spatial computing labs explore Apple VisionOS, Unity 3D, and WebXR to engineer immersive architectural walkthroughs, medical training simulators, and industrial digital twins.',
      highlights: [
        'Unity 3D & Unreal Engine spatial interactive rendering',
        'VisionOS gesture recognition & eye-tracking UX',
        'Industrial digital twins for remote equipment diagnostics'
      ],
      metric: '60 FPS 3D Rendering'
    },
    {
      name: 'Edge Computing & IoT',
      category: 'Distributed Processing',
      icon: Cpu,
      status: 'Production Ready',
      badge: 'Sub-ms Edge Nodes',
      accent: 'from-[#10B981] to-[#059669]',
      seoContent:
        'We push computation directly to physical edge devices and 5G gateways, eliminating cloud latency for autonomous vehicle telemetry, industrial robotics, and smart-city sensor grids.',
      highlights: [
        'AWS GreenGrass & Cloudflare Workers edge deployment',
        'TensorFlow Lite on-device ML anomaly alerting',
        'Sub-millisecond data aggregation at the network edge'
      ],
      metric: '90% Latency Reduction'
    },
    {
      name: 'Quantum-Safe Encryption',
      category: 'Next-Gen Cyber Defense',
      icon: Lock,
      status: 'R&D Labs • Enterprise Pilot',
      badge: 'Post-Quantum Cryptography',
      accent: 'from-[#F59E0B] to-[#D97706]',
      seoContent:
        'We prepare enterprise infrastructure for the post-quantum era by implementing lattice-based cryptographic algorithms and quantum-resistant SSL/TLS handshakes for banking and government clients.',
      highlights: [
        'Lattice-based cryptography & NIST PQC algorithms',
        'Crypto-agility auditing for legacy financial ledgers',
        'Quantum-resistant key encapsulation mechanisms (KEM)'
      ],
      metric: 'Quantum-Proof Security'
    }
  ];

  return (
    <section id="innovation-future-tech" className="section-spacing px-6 lg:px-12 bg-slate-50 text-slate-800 relative overflow-hidden border-b border-slate-200">
      {/* Ambient Radial Glowing Lights */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-gradient-to-tr from-[#2F6BFF]/25 to-[#9333EA]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[500px] bg-gradient-to-l from-[#3CCBFF]/20 to-[#10B981]/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-white/15 text-[#3CCBFF] text-xs font-bold uppercase tracking-widest mb-4"
            >
              <Sparkles size={14} className="text-[#3CCBFF]" />
              <span>INNOVATION LABS & R&D</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
            >
              Innovation & <span className="bg-gradient-to-r from-[#3CCBFF] to-[#2F6BFF] bg-clip-text text-transparent">Future Technologies</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-[#CBD5E1] max-w-lg font-normal"
          >
            We continuously research and pilot frontier technologies in our dedicated R&D lab to give our enterprise partners an insurmountable competitive advantage.
          </motion.p>
        </div>

        {/* 5 Innovation Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {innovationItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative rounded-[28px] p-8 bg-white/[0.06] backdrop-blur-2xl border border-white/15 hover:border-[#3CCBFF]/60 shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:shadow-[0_25px_60px_rgba(60,203,255,0.15)] hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Top Header & Status Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-white/15 flex items-center justify-center text-slate-800 group-hover:scale-110 group-hover:bg-blue-600 group-hover:border-[#3CCBFF] transition-all duration-300 shadow-md">
                      <Icon size={28} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white text-[#3CCBFF] border border-white/15">
                      {item.status}
                    </span>
                  </div>

                  {/* Title & Badge */}
                  <div className="mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#93C5FD]">
                      {item.badge}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800 font-heading group-hover:text-[#3CCBFF] transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  {/* Description */}
                  <div className="p-4 rounded-2xl bg-white/[0.04] border border-slate-200 mb-6">
                    <p className="text-xs text-[#CBD5E1] leading-relaxed">
                      &ldquo;{item.seoContent}&rdquo;
                    </p>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2.5 mb-6">
                    {item.highlights.map((hItem, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2 text-xs text-[#E2E8F0]">
                        <CheckCircle2 size={15} className="text-[#3CCBFF] shrink-0 mt-0.5" />
                        <span>{hItem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Metric */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
                    Innovation Impact
                  </span>
                  <span className="text-[11px] font-black px-3 py-1 rounded-xl bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] text-slate-800 shadow">
                    {item.metric}
                  </span>
                </div>
              </motion.div>
            );
          })}

          {/* Dedicated R&D Labs CTA Card (6th slot in 3-column grid) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="rounded-[28px] p-8 bg-gradient-to-br from-[#1E40AF] via-[#2F6BFF] to-slate-800 border border-slate-200 shadow-2xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-44 h-44 bg-[#3CCBFF]/20 rounded-full blur-3xl pointer-events-none" />

            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-slate-800 text-[10px] font-bold uppercase tracking-wider mb-4 border border-white/15">
                <Sparkles size={12} />
                <span>Partner With Our R&D Lab</span>
              </span>
              <h3 className="text-2xl font-black text-slate-800 font-heading">
                Exploring Custom Frontier Tech?
              </h3>
              <p className="text-xs sm:text-sm text-[#E2E8F0] mt-3 leading-relaxed">
                Whether you want to prototype an autonomous AI multi-agent copilot or audit smart contract security, our R&D architects are ready.
              </p>
            </div>

            <div className="pt-6">
              <a
                href="#contact"
                className="inline-flex items-center justify-between w-full p-4 rounded-2xl bg-white text-slate-800 font-bold text-sm hover:bg-[#3CCBFF] transition-colors shadow-lg"
              >
                <span>Schedule an Innovation Workshop</span>
                <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
