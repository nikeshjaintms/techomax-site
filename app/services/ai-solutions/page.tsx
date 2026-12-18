import React from "react";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import CTASection from "@/components/CTASection";
import Technologies from "@/components/Technologies";
import AiSolutionsSection from "@/components/services/AiSolutionsSection";

export const metadata: Metadata = constructMetadata({
  title: "AI & Machine Learning Solutions | Techomax Solution",
  description:
    "Enterprise AI engineering services. We build custom machine learning models, predictive analytics, and generative AI solutions to automate and optimize your business.",
  canonicalUrl: "https://www.techomaxsolution.com/services/ai-solutions",
});

export default function AISolutionsPage() {
  return (
    <div className="flex flex-col min-h-screen pt-[80px] lg:pt-[118px] bg-slate-50">
      {/* Hero */}
      <section className="py-20 md:py-32 px-6 lg:px-12 relative overflow-hidden bg-slate-800 text-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-slate-800 to-slate-900" />
        </div>
        
        <div className="max-w-[1400px] mx-auto relative z-10 text-center max-w-4xl mx-auto">
          <span className="inline-block py-1.5 px-4 rounded-full bg-blue-500/20 text-blue-300 font-bold text-xs uppercase tracking-widest mb-6 border border-blue-400/20">
            Enterprise Services
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight mb-6 leading-tight text-white">
            AI & Machine Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Engineering</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            Transform your business operations with custom-built artificial intelligence solutions. From predictive analytics to Generative AI, we engineer intelligent systems that scale.
          </p>
        </div>
      </section>

      {/* Content */}
      <AiSolutionsSection
        sectionTitle="Automate, Predict, and Innovate"
        introduction="Our AI engineering team specializes in integrating advanced machine learning capabilities into existing enterprise architectures or building entirely new AI-native platforms from the ground up."
        imageSrc="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80"
        capabilities={[
          { title: "Generative AI & Large Language Models (LLMs)", description: "Develop and integrate custom LLMs into your applications for intelligent generation and natural language interaction.", icon: "Sparkles" },
          { title: "Predictive Analytics & Forecasting", description: "Use historical data to predict future outcomes with high precision, optimizing resource allocation and strategy.", icon: "LineChart" },
          { title: "Computer Vision & Image Processing", description: "Extract critical data from visual sources automatically with state-of-the-art vision models.", icon: "Eye" },
          { title: "Natural Language Processing (NLP)", description: "Enhance user experiences through semantic search, sentiment analysis, and conversational AI chatbots.", icon: "MessageSquare" },
          { title: "AI-driven Process Automation", description: "Automate complex, repetitive workflows to reduce human error and increase operational velocity.", icon: "Zap" }
        ]}
      />

      <Technologies />
      <CTASection />
    </div>
  );
}
