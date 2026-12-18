"use client";
import React from 'react';
import { motion, Variants } from 'framer-motion';

interface AiMegaMenuProps {
  onSelectService: (page: string) => void;
  onClose: () => void;
  onConsultation?: () => void;
}

export default function AiMegaMenu({
  onSelectService,
  onClose,
  onConsultation
}: AiMegaMenuProps) {
  
  const handleItemClick = (path: string) => {
    onSelectService(path);
    onClose();
  };

  const discoverItems = [
    { label: "AI Strategy & Consulting", path: "/ai-services/ai-strategy-consulting" },
    { label: "AI Readiness Audit", path: "/ai-services/ai-readiness-audit" },
    { label: "AI Integration", path: "/ai-services/ai-integration" },
    { label: "AI Support & Maintenance", path: "/ai-services/ai-support-maintenance" },
    { label: "AI Use Case Discovery Audit", path: "/ai-services/ai-use-case-discovery-audit" }
  ];

  const buildItemsLeft = [
    { label: "Generative AI", path: "/ai-services/generative-ai" },
    { label: "Adaptive AI", path: "/ai-services/adaptive-ai" },
    { label: "AI Agent", path: "/ai-services/ai-agent-development" },
    { label: "Computer Vision", path: "/ai-services/computer-vision" },
    { label: "Workflow Automation", path: "/ai-services/workflow-automation" },
    { label: "MCP & Tool Connectivity", path: "/ai-services/mcp-tool-connectivity" },
    { label: "AI MVP", path: "/ai-services/ai-mvp" },
    { label: "Machine Learning", path: "/ai-services/machine-learning" }
  ];

  const buildItemsRight = [
    { label: "Agentic AI", path: "/ai-services/agentic-ai" },
    { label: "AI/ML Solution", path: "/ai-services/ai-development" },
    { label: "NLP Development", path: "/ai-services/nlp-services" },
    { label: "RAG & AI Search", path: "/ai-services/ai-search-engines" },
    { label: "LLM Development", path: "/ai-services/llm-development" },
    { label: "AI Copilots & Chatbots", path: "/ai-services/ai-copilots" },
    { label: "LLM Integration", path: "/ai-services/llm-integration" },
    { label: "Data Engineering", path: "/ai-services/data-engineering" }
  ];

  const optimizeItems = [
    { label: "AIOps & MLOps", path: "/ai-services/mlops" },
    { label: "LLM Fine-Tuning", path: "/ai-services/llm-fine-tuning" },
    { label: "AI Staffing", path: "/ai-staffing" }
  ];

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut" as const,
        when: "beforeChildren" as const,
        staggerChildren: 0.05
      }
    },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute left-0 right-0 top-full w-full bg-[#0c1e33] border-t border-[#1e344e] shadow-[0_25px_60px_rgba(0,0,0,0.5)] z-50 overflow-hidden"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch min-h-[400px]">
          
          {/* Left Content (3 Columns) */}
          <motion.div variants={itemVariants} className="lg:col-span-3 px-4 border-r border-[#1e344e] flex flex-col justify-between h-full pr-8">
            <div>
              <h3 className="text-[32px] leading-tight text-white mb-6 font-serif tracking-wide" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
                AI<br/>Implementation<br/>Framework
              </h3>
              <p className="text-[14px] text-slate-400 leading-relaxed font-medium">
                A structured, end-to-end methodology for taking businesses from AI-curious to AI-first, with a dedicated specialist for every layer of the journey.
              </p>
            </div>
          </motion.div>

          {/* Right Side Grid (9 Columns total split into 4 visual columns) */}
          <div className="lg:col-span-9 grid grid-cols-1 lg:grid-cols-4 gap-8 px-8 content-start">
            
            {/* Discover & Align (1 Col) */}
            <motion.div variants={itemVariants} className="flex flex-col">
              <h4 className="text-[20px] text-white font-serif mb-4 min-h-[56px] flex items-end leading-snug" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>Discover & Align</h4>
              <div className="w-full h-px bg-white mb-6"></div>
              <div className="flex flex-col gap-4">
                {discoverItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleItemClick(item.path)}
                    className="text-left text-[14px] text-slate-300 font-medium hover:text-white hover:translate-x-1 transition-all duration-300 w-full leading-snug cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Build & Implement (2 Cols) */}
            <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col">
              <h4 className="text-[20px] text-white font-serif mb-4 min-h-[56px] flex items-end leading-snug" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>Build & Implement</h4>
              <div className="w-full h-px bg-white mb-6"></div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                <div className="flex flex-col gap-4">
                  {buildItemsLeft.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleItemClick(item.path)}
                      className="text-left text-[14px] text-slate-300 font-medium hover:text-white hover:translate-x-1 transition-all duration-300 w-full leading-snug cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col gap-4">
                  {buildItemsRight.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleItemClick(item.path)}
                      className="text-left text-[14px] text-slate-300 font-medium hover:text-white hover:translate-x-1 transition-all duration-300 w-full leading-snug cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Optimize & Scale (1 Col) */}
            <motion.div variants={itemVariants} className="flex flex-col">
              <h4 className="text-[20px] text-white font-serif mb-4 min-h-[56px] flex items-end leading-snug" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>Optimize & Scale</h4>
              <div className="w-full h-px bg-white mb-6"></div>
              <div className="flex flex-col gap-4">
                {optimizeItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleItemClick(item.path)}
                    className="text-left text-[14px] text-slate-300 font-medium hover:text-white hover:translate-x-1 transition-all duration-300 w-full leading-snug cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </motion.div>
  );
}
