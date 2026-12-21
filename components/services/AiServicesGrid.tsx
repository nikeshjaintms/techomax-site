import React from "react";
import Link from "next/link";

const services = [
  {
    title: "AI Agent Development",
    description: "Autonomous AI automation",
    href: "/ai-services/ai-agent-development",
  },
  {
    title: "AI Integration",
    description: "Seamless AI across your systems.",
    href: "/ai-services/ai-integration",
  },
  {
    title: "AI Staffing",
    description: "Expert AI talent, on demand.",
    href: "/ai-services/ai-staffing",
  },
  {
    title: "AI Consulting",
    description: "Strategic AI for business growth.",
    href: "/ai-services/ai-consulting",
  },
  {
    title: "LLM Integration",
    description: "Integrating LLMs into real workflows.",
    href: "/ai-services/llm-integration",
  },
  {
    title: "LLM Development",
    description: "Custom large language model solutions.",
    href: "/ai-services/llm-development",
  },
  {
    title: "Generative AI",
    description: "Creative AI for smarter innovation.",
    href: "/ai-services/generative-ai",
  },
  {
    title: "Agentic AI Development",
    description: "Goal-driven AI with decision autonomy.",
    href: "/ai-services/agentic-ai",
  },
  {
    title: "Enterprise AI Integration Services",
    description: "Scalable AI for enterprise systems.",
    href: "/ai-services/enterprise-ai-integration",
  },
  {
    title: "AI Data Engineering Services",
    description: "Building strong foundations for AI.",
    href: "/ai-services/data-engineering",
  },
  {
    title: "Multimodal AI Development",
    description: "AI that understands text & images",
    href: "/ai-services/multimodal-ai",
  },
  {
    title: "AI Model Deployment & MLOps Services",
    description: "Secure deployment & lifecycle control",
    href: "/ai-services/mlops",
  },
];

export default function AiServicesGrid() {
  return (
    <section className="relative bg-white section-spacing overflow-hidden">
      {/* Background decorations matching the image */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-60 -translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-60 translate-x-1/2 pointer-events-none"></div>
      
      {/* Tiny connecting dots/lines decoration on left edge (optional stylistic touch) */}
      <div className="absolute top-1/2 left-4 w-12 h-48 border-l border-blue-100 opacity-50 hidden lg:block">
        <div className="absolute top-0 -left-1 w-2 h-2 rounded-full bg-cyan-300"></div>
        <div className="absolute bottom-0 -left-1 w-2 h-2 rounded-full bg-cyan-300"></div>
        <div className="absolute top-1/2 -left-1 w-2 h-2 rounded-full bg-cyan-300"></div>
      </div>

      {/* Red vertical accent bar on the right edge as seen in image */}
      <div className="absolute top-1/2 right-0 w-2 h-24 bg-red-600 rounded-l-md -translate-y-1/2 hidden lg:block"></div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {services.map((service, idx) => (
            <Link href={service.href} key={idx} className="group flex flex-col items-start p-6 rounded-xl hover:bg-slate-50 transition-colors">
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-500 text-sm">
                {service.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
