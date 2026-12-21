"use client";
import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Cpu, Bot, BarChart3 } from 'lucide-react';
import { OpenAiIcon, TensorFlowIcon, PyTorchIcon } from '../icons/TechIcons';
import TechInteractiveFlipCard from './TechInteractiveFlipCard';
import TechCardGridSlider from './TechCardGridSlider';

export default function TechAiMlSection() {
  const aiTechs = [
    {
      name: 'OpenAI & LLM Ecosystem',
      category: 'Generative AI',
      icon: OpenAiIcon,
      badge: 'GPT-4o & Custom RAG',
      accent: 'from-[#10A37F] to-[#059669]',
      seoContent:
        'We integrate cutting-edge OpenAI GPT-4o models and open-weight LLMs into enterprise workflows, utilizing vector databases and Retrieval-Augmented Generation (RAG) to deliver autonomous, domain-specific AI copilots.',
      highlights: [
        'Custom RAG knowledge bases with zero data hallucination',
        'Fine-tuned domain models for finance, healthcare & legal',
        'Strict SOC2 & HIPAA compliant token processing'
      ],
      metric: '99.8% Response Accuracy'
    },
    {
      name: 'TensorFlow Engine',
      category: 'Deep Learning',
      icon: TensorFlowIcon,
      badge: 'Google Neural Networks',
      accent: 'from-[#FF6F00] to-[#E65100]',
      seoContent:
        'We build and deploy scalable neural network architectures using Google TensorFlow, powering computer vision, real-time object detection, and edge-device AI inference with TensorFlow Lite.',
      highlights: [
        'Convolutional (CNN) & Recurrent (RNN) network training',
        'TensorFlow Lite optimization for mobile & IoT hardware',
        'High-concurrency cloud TPUs & GPU cluster inference'
      ],
      metric: 'Real-Time Edge Inference'
    },
    {
      name: 'PyTorch Platform',
      category: 'Deep Learning',
      icon: PyTorchIcon,
      badge: 'Meta AI Framework',
      accent: 'from-[#EE4C2C] to-[#C62828]',
      seoContent:
        'Our data scientists utilize PyTorch for rapid algorithmic research, custom transformer model design, and high-performance tensor computing across complex unstructured datasets.',
      highlights: [
        'Dynamic computational graphs for adaptive research',
        'TorchScript production compilation & scaling',
        'HuggingFace Transformer & diffusion model pipelines'
      ],
      metric: '4x Training Velocity'
    },
    {
      name: 'Python AI Ecosystem',
      category: 'Data Science & ML',
      icon: Cpu,
      badge: 'LangChain & Scikit-Learn',
      accent: 'from-[#2F6BFF] to-[#1E40AF]',
      seoContent:
        'We harness Python’s premier machine learning libraries including Scikit-Learn, Pandas, NumPy, and LangChain to build autonomous agentic pipelines, predictive analytics, and enterprise AI automations.',
      highlights: [
        'LangChain agentic workflows & multi-tool orchestrations',
        'Predictive algorithmic modeling & regression engines',
        'Automated enterprise ETL pipelines & data warehousing'
      ],
      metric: '10x Pipeline Efficiency'
    },
    {
      name: 'Conversational Chatbot Engines',
      category: 'NLP & Voice AI',
      icon: Bot,
      badge: 'Omnichannel NLP',
      accent: 'from-[#3CCBFF] to-[#2F6BFF]',
      seoContent:
        'We engineer intelligent conversational agents and voice assistants that resolve up to 80% of customer support inquiries instantly across web, WhatsApp, and mobile interfaces.',
      highlights: [
        'Multi-lingual sentiment analysis & intent recognition',
        'Seamless CRM & live-agent escalation protocols',
        'Sub-second streaming voice & speech-to-text response'
      ],
      metric: '80% Ticket Containment'
    },
    {
      name: 'Predictive Analytics & ML',
      category: 'Business Intelligence',
      icon: BarChart3,
      badge: 'Forecasting & BI',
      accent: 'from-[#9333EA] to-[#6B21A8]',
      seoContent:
        'Our predictive machine learning models forecast demand, detect anomalies in real-time financial transactions, and optimize supply chain inventories with mathematical precision.',
      highlights: [
        'Time-series forecasting & demand elasticity modeling',
        'Automated fraud detection & anomaly alerting',
        'BigQuery ML & cloud warehouse native execution'
      ],
      metric: '35% Cost Reduction'
    }
  ];

  return (
    <section id="ai-ml-technologies" className="section-spacing px-6 lg:px-12 bg-slate-900 relative overflow-hidden border-b border-slate-800">
      {/* Ambient Glows */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-[#2F6BFF]/20 to-[#3CCBFF]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-[#10A37F]/20 to-[#059669]/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#3CCBFF]/10 border border-[#3CCBFF]/20 text-[#3CCBFF] text-xs font-bold uppercase tracking-widest mb-4"
            >
              <Sparkles size={14} className="animate-spin" style={{ animationDuration: '6s' }} />
              <span>NEXT-GEN AI ARCHITECTURES</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tight"
            >
              Autonomous <span className="bg-gradient-to-r from-[#3CCBFF] to-[#2F6BFF] bg-clip-text text-transparent">AI & Machine Learning</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-[#CBD5E1] max-w-lg font-normal"
          >
            We deploy production-grade generative AI, neural networks, and custom NLP models that automate complex reasoning and drive exponential business efficiency.
          </motion.p>
        </div>

        {/* AI Technologies Slider (Single row of 3 cards per view) */}
        <TechCardGridSlider>
          {aiTechs.map((tech) => (
            <div key={tech.name} className="flex w-full h-full">
              <TechInteractiveFlipCard
                name={tech.name}
                category={tech.category}
                icon={tech.icon}
                badge={tech.badge}
                seoContent={tech.seoContent}
                highlights={tech.highlights}
                metric={tech.metric}
              />
            </div>
          ))}
        </TechCardGridSlider>
      </div>
    </section>
  );
}
