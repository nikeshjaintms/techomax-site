import React from "react";
import { Sparkle } from "lucide-react";
import Link from "next/link";

export default function AiImplementationFramework() {
  return (
    <section className="bg-[#0b1120] text-white py-24 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column */}
          <div className="lg:w-1/3 flex flex-col justify-between relative border-b border-white/10 pb-10 lg:border-b-0 lg:pb-0 lg:border-r lg:pr-16">
            <div>
              <h2 
                className="text-4xl lg:text-5xl font-serif mb-6 leading-tight" 
                style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}
              >
                AI<br />
                Implementation<br />
                Framework
              </h2>
              <p className="text-slate-400 leading-relaxed text-sm lg:text-base pr-4">
                A structured, end-to-end methodology for taking businesses from AI-curious to AI-first, with a dedicated specialist for every layer of the journey.
              </p>
            </div>
            
            <div className="mt-16 text-slate-700">
              <Sparkle size={32} strokeWidth={1} className="opacity-50" />
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            
            {/* Discover & Align */}
            <div>
              <h3 className="text-xl font-serif mb-4" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
                Discover & Align
              </h3>
              <div className="h-[1px] w-full bg-white/20 mb-6"></div>
              <ul className="space-y-4">
                {[
                  { label: "AI Strategy & Consulting", href: "/ai-services/ai-strategy-consulting" },
                  { label: "AI Readiness Audit", href: "/ai-services/ai-readiness-audit" },
                  { label: "AI Integration", href: "/ai-services/ai-integration" },
                  { label: "AI Support & Maintenance", href: "/ai-services/ai-support-maintenance" },
                  { label: "AI Use Case Discovery Audit", href: "/ai-services/ai-use-case-discovery-audit" }
                ].map((item, i) => (
                  <li key={i}>
                    <Link 
                      href={item.href}
                      className="text-[#a0aab8] text-sm hover:text-white transition-colors font-medium block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Build & Implement */}
            <div className="md:col-span-2">
              <h3 className="text-xl font-serif mb-4" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
                Build & Implement
              </h3>
              <div className="h-[1px] w-full bg-white/20 mb-6"></div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {/* Column 1 */}
                <ul className="space-y-4">
                  {[
                    "Generative AI",
                    "Adaptive AI",
                    "AI Agent",
                    "Computer Vision",
                    "Workflow Automation",
                    "MCP & Tool Connectivity",
                    "AI MVP",
                    "Machine Learning"
                  ].map((item, i) => (
                    <li key={i} className="text-[#a0aab8] text-sm hover:text-white transition-colors cursor-default font-medium">
                      {item}
                    </li>
                  ))}
                </ul>
                
                {/* Column 2 */}
                <ul className="space-y-4">
                  {[
                    "Agentic AI",
                    "AI/ML solution",
                    "NLP Development",
                    "RAG System",
                    "LLM Development",
                    "Chatbot Development",
                    "SaaS AI",
                    "Data Engineering"
                  ].map((item, i) => (
                    <li key={i} className="text-[#a0aab8] text-sm hover:text-white transition-colors cursor-default font-medium">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Optimize & Scale */}
            <div>
              <h3 className="text-xl font-serif mb-4" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
                Optimize & Scale
              </h3>
              <div className="h-[1px] w-full bg-white/20 mb-6"></div>
              <ul className="space-y-4">
                {[
                  "AIOps & MLOps",
                  "AI Training",
                  "Model Retraining"
                ].map((item, i) => (
                  <li key={i} className="text-[#a0aab8] text-sm hover:text-white transition-colors cursor-default font-medium">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
