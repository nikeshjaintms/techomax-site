"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Table, CheckCircle2, Star, Filter, ShieldCheck, Zap, Award, BarChart2 } from 'lucide-react';
import {
  ReactIcon,
  AngularIcon,
  VuejsIcon,
  NodejsIcon,
  LaravelIcon,
  PythonIcon,
  FlutterIcon,
  AppleIcon,
  AndroidIcon,
  AwsIcon,
  GoogleCloudIcon,
  OpenAiIcon,
  TensorFlowIcon
} from '../icons/TechIcons';

interface TechComparisonItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Cloud & DevOps' | 'AI & ML';
  icon: React.FC<{ size?: number; className?: string }>;
  type: string;
  bestFor: string;
  performance: string;
  scalability: string;
  popularity: number; // 1-100
  expertise: string;
}

const COMPARISON_DATA: TechComparisonItem[] = [
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    icon: ReactIcon,
    type: 'UI Component Library',
    bestFor: 'Complex SPAs, SaaS & High-Interactivity Web Apps',
    performance: '98 / 100 (Virtual DOM)',
    scalability: 'Enterprise High',
    popularity: 96,
    expertise: '50+ Apps Delivered'
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'Frontend',
    icon: AngularIcon,
    type: 'Full-Featured Framework',
    bestFor: 'Large Enterprise Portals & Regulated CRM Systems',
    performance: '94 / 100 (RxJS Reactive)',
    scalability: 'Enterprise Strict',
    popularity: 88,
    expertise: '10+ Yrs Experience'
  },
  {
    id: 'vue',
    name: 'Vue.js',
    category: 'Frontend',
    icon: VuejsIcon,
    type: 'Progressive Framework',
    bestFor: 'Fast Lightweight Web Apps & Incremental Adoption',
    performance: '96 / 100 (Proxy Reactive)',
    scalability: 'High Flexibility',
    popularity: 85,
    expertise: '25+ Apps Delivered'
  },
  {
    id: 'node',
    name: 'Node.js',
    category: 'Backend',
    icon: NodejsIcon,
    type: 'Event-Driven Runtime',
    bestFor: 'High-Concurrency APIs, Real-Time Sockets & Microservices',
    performance: '97 / 100 (Non-Blocking I/O)',
    scalability: 'Unlimited Horizontal',
    popularity: 95,
    expertise: 'Core API Specialty'
  },
  {
    id: 'laravel',
    name: 'Laravel (PHP)',
    category: 'Backend',
    icon: LaravelIcon,
    type: 'MVC Web Framework',
    bestFor: 'Full-Stack Web Applications, E-Commerce & Rapid MVPs',
    performance: '92 / 100 (Eloquent Cache)',
    scalability: 'Enterprise Scalable',
    popularity: 91,
    expertise: '35+ Projects Built'
  },
  {
    id: 'python',
    name: 'Python (FastAPI / Django)',
    category: 'Backend',
    icon: PythonIcon,
    type: 'Asynchronous API / Full Stack',
    bestFor: 'AI/ML Backend Integration & Data-Intensive Systems',
    performance: '95 / 100 (AsyncIO)',
    scalability: 'AI-Grade High',
    popularity: 98,
    expertise: 'AI/ML API Standard'
  },
  {
    id: 'flutter',
    name: 'Flutter (Dart)',
    category: 'Mobile',
    icon: FlutterIcon,
    type: 'Cross-Platform SDK',
    bestFor: 'iOS, Android & Web Single Codebase 60 FPS Apps',
    performance: '96 / 100 (Skia Native Engine)',
    scalability: 'Multi-Screen High',
    popularity: 92,
    expertise: '30+ Cross-Platform Apps'
  },
  {
    id: 'ios-swift',
    name: 'iOS Native (Swift)',
    category: 'Mobile',
    icon: AppleIcon,
    type: 'Apple Native SDK',
    bestFor: 'Enterprise Apple Ecosystem & Hardware Sensor Control',
    performance: '100 / 100 (Native Metal/HIG)',
    scalability: 'Apple Native Max',
    popularity: 94,
    expertise: 'AppleHIG Certified'
  },
  {
    id: 'android-kotlin',
    name: 'Android Native (Kotlin)',
    category: 'Mobile',
    icon: AndroidIcon,
    type: 'Google Android SDK',
    bestFor: 'High-Penetration Android Devices & IoT Bluetooth Apps',
    performance: '99 / 100 (Kotlin Coroutines)',
    scalability: '2.5B+ Device Reach',
    popularity: 93,
    expertise: 'Android Expert Team'
  },
  {
    id: 'aws',
    name: 'AWS Cloud',
    category: 'Cloud & DevOps',
    icon: AwsIcon,
    type: 'Enterprise Cloud Infrastructure',
    bestFor: 'Global Multi-Region Deployment, EC2 & EKS K8s',
    performance: '99.995% SLA Availability',
    scalability: 'Unlimited Global',
    popularity: 97,
    expertise: 'AWS Consulting Partner'
  },
  {
    id: 'gcp',
    name: 'Google Cloud (GCP)',
    category: 'Cloud & DevOps',
    icon: GoogleCloudIcon,
    type: 'Cloud Infrastructure & AI',
    bestFor: 'BigQuery ML Analytics, Autoscaling & GKE Containers',
    performance: '99.995% Google Fiber SLA',
    scalability: 'Google Tier-1 Backbone',
    popularity: 93,
    expertise: 'GCP Certified Team'
  },
  {
    id: 'openai',
    name: 'OpenAI GPT Ecosystem',
    category: 'AI & ML',
    icon: OpenAiIcon,
    type: 'Generative AI & RAG',
    bestFor: 'Autonomous AI Agents, Domain Chatbots & NLP Workflows',
    performance: '99% Reasoning Accuracy',
    scalability: 'Enterprise API Scalable',
    popularity: 99,
    expertise: '20+ RAG Deployments'
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow / PyTorch',
    category: 'AI & ML',
    icon: TensorFlowIcon,
    type: 'Deep Learning Frameworks',
    bestFor: 'Computer Vision, Custom Neural Networks & Edge Inference',
    performance: 'GPU / TPU Accelerated',
    scalability: 'Cluster-Level High',
    popularity: 94,
    expertise: 'MLOps Specialized'
  }
];

export default function TechComparisonTable() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Frontend', 'Backend', 'Mobile', 'Cloud & DevOps', 'AI & ML'];

  const filteredData =
    selectedCategory === 'All'
      ? COMPARISON_DATA
      : COMPARISON_DATA.filter((item) => item.category === selectedCategory);

  return (
    <section id="technology-comparison" className="section-spacing px-6 lg:px-12 bg-white relative overflow-hidden border-b border-[rgba(47,107,255,0.08)]">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-[#2F6BFF]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4"
          >
            <Table size={14} />
            <span>INTERACTIVE ARCHITECTURE MATRIX</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
          >
            Technology <span className="bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] bg-clip-text text-transparent">Comparison Matrix</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed"
          >
            Compare our core frameworks across performance benchmarks, scalability metrics, and Techomax engineering expertise.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-sm ${
                selectedCategory === cat
                  ? 'bg-slate-800 text-white shadow-md scale-105'
                  : 'bg-slate-50 text-slate-500 hover:bg-blue-600/10 hover:text-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Comparison Table Container (Glassmorphic Card) */}
        <div className="rounded-[28px] bg-[#F7FAFF]/90 backdrop-blur-xl border border-[rgba(47,107,255,0.15)] shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left min-w-[900px]">
              <thead>
                <tr className="bg-slate-800 text-white text-xs font-bold uppercase tracking-wider border-b border-white/10">
                  <th className="py-5 px-6">Technology</th>
                  <th className="py-5 px-6">Category / Type</th>
                  <th className="py-5 px-6">Best For</th>
                  <th className="py-5 px-6">Performance Metric</th>
                  <th className="py-5 px-6">Scalability</th>
                  <th className="py-5 px-6">Adoption Score</th>
                  <th className="py-5 px-6 text-right">Techomax Expertise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(47,107,255,0.08)]">
                <AnimatePresence>
                  {filteredData.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2, delay: idx * 0.03 }}
                        className="hover:bg-white transition-colors group"
                      >
                        {/* Technology Column */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white border border-[rgba(47,107,255,0.15)] flex items-center justify-center text-slate-800 group-hover:scale-110 group-hover:bg-slate-800 group-hover:text-white transition-all shadow-sm">
                              <Icon size={20} />
                            </div>
                            <div>
                              <div className="font-bold text-slate-800 font-heading text-sm group-hover:text-blue-600 transition-colors">
                                {item.name}
                              </div>
                              <div className="text-[10px] text-slate-500 font-semibold uppercase">
                                {item.category}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Type */}
                        <td className="py-4 px-6 text-xs text-[#334155] font-semibold">
                          {item.type}
                        </td>

                        {/* Best For */}
                        <td className="py-4 px-6 text-xs text-slate-500 max-w-[220px]">
                          {item.bestFor}
                        </td>

                        {/* Performance */}
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#10B981]/10 text-[#059669] text-xs font-bold">
                            <Zap size={13} />
                            {item.performance}
                          </span>
                        </td>

                        {/* Scalability */}
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-800">
                            <ShieldCheck size={14} className="text-blue-600" />
                            {item.scalability}
                          </span>
                        </td>

                        {/* Popularity / Adoption */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] rounded-full"
                                style={{ width: `${item.popularity}%` }}
                              />
                            </div>
                            <span className="text-xs font-bold text-slate-800">{item.popularity}%</span>
                          </div>
                        </td>

                        {/* Techomax Expertise Badge */}
                        <td className="py-4 px-6 text-right">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 text-white text-[11px] font-bold tracking-wide shadow-sm">
                            <Award size={13} className="text-[#3CCBFF]" />
                            {item.expertise}
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
