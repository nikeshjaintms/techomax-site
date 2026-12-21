import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AiImplementationFramework from '@/components/services/AiImplementationFramework';
import AiCustomSolutions from '@/components/services/AiCustomSolutions';

export const metadata: Metadata = {
  title: 'AI Development Services | Techomax Solution',
  description: 'Explore our comprehensive suite of Artificial Intelligence services.',
};

const topAiServices = [
  { title: "AI Agent Development", desc: "Autonomous AI automation", href: "/ai-services/ai-agent-development" },
  { title: "AI Integration", desc: "Seamless AI across your systems.", href: "/ai-services/ai-integration" },
  { title: "AI Staffing", desc: "Expert AI talent, on demand.", href: "/ai-staffing" },
  { title: "AI Consulting", desc: "Strategic AI for business growth.", href: "/ai-services/ai-strategy-consulting" },
  { title: "LLM Integration", desc: "Integrating LLMs into real workflows.", href: "/ai-services/llm-integration" },
  { title: "LLM Development", desc: "Custom large language model solutions.", href: "/ai-services/llm-development" },
  { title: "Generative AI", desc: "Creative AI for smarter innovation.", href: "/ai-services/generative-ai" },
  { title: "Agentic AI Development", desc: "Goal-driven AI with decision autonomy.", href: "/ai-services/agentic-ai" },
  { title: "Enterprise AI Integration Services", desc: "Scalable AI for enterprise systems.", href: "/ai-services/enterprise-ai-integration" },
  { title: "AI Data Engineering Services", desc: "Building strong foundations for AI.", href: "/ai-services/data-engineering" },
  { title: "Multimodal AI Development", desc: "AI that understands text & images", href: "/ai-services/multimodal-ai" },
  { title: "AI Model Deployment & MLOps Services", desc: "Secure deployment & lifecycle control", href: "/ai-services/mlops" }
];

export default function AiServicesIndex() {
  return (
    <div className="bg-white min-h-screen overflow-x-hidden">
      <section className="relative flex min-h-[520px] md:min-h-[600px] items-center overflow-hidden bg-slate-950 pt-[112px] pb-16 md:pt-[130px]">
        <Image
          src="/images/ai_hero_graphic.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,.96)_0%,rgba(2,6,23,.82)_48%,rgba(2,6,23,.35)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(2,6,23,.12),rgba(2,6,23,.55))]" />
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 lg:px-12">
          <div className="max-w-[760px]">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-cyan-300">
              AI Solutions Built for Real-World Scale
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              Top AI &amp; ML Development Company | Custom AI Solutions
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 md:text-lg">
              AI &amp; ML experts in Generative AI, LLMs, chatbots, predictive analytics, computer vision &amp; MLOps.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 section-spacing">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {topAiServices.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group flex flex-col justify-between p-6 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-white hover:border-blue-200 hover:shadow-lg transition-all duration-300"
            >
              <div>
                <h3 className="text-[19px] font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                <p className="text-slate-600 text-[15px] mb-4">{service.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                Explore <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Custom AI Solutions Section */}
      <AiCustomSolutions />

      {/* AI Implementation Framework Section */}
      <AiImplementationFramework />
    </div>
  );
}
