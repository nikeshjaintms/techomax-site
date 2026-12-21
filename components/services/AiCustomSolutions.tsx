"use client";
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface Feature {
  title: string;
  description: string;
  iconUrl: string;
}

interface AiCustomSolutionsProps {
  title?: string;
  highlightText?: string;
  titleSuffix?: string;
  description?: string;
  imageSrc?: string;
  features?: Feature[];
}

export default function AiCustomSolutions({
  title = "Custom",
  highlightText = "Artificial Intelligence Solutions",
  titleSuffix = "to Make AI Accessibility for Everyone",
  description = "As an independent AI development company, we are experts in custom artificial intelligence development solutions for multinational businesses. Our dedicated AI developers utilize modern artificial intelligence capabilities. Taking inspiration and staying on top of every tech trend among top-rated AI software development companies, we curate industry-specific AI solutions for our diversified client base.",
  imageSrc = "/images/ai_neural_face.jpg",
  features = [
    {
      title: "NLP",
      description: "Harness the outstanding capabilities of NLP programming to gain legitimate audience insights. Our AI solutions company's in-house team is well-versed in NLP algorithms and approaches, enabling businesses to completely reinvent user interaction for their targeted demographic.",
      iconUrl: "https://www.hyperlinkinfosystem.com/assets/img/ai-development/nlp.svg"
    },
    {
      title: "Computer Vision",
      description: "Our artificial intelligence development services team specializes in transforming raw photographs and videos into valuable business insights by recognizing and interpreting visual data. For more accurate and efficient outcomes, we utilize computer vision solutions for biometric authentication, video monitoring, and analytics.",
      iconUrl: "https://www.hyperlinkinfosystem.com/assets/img/ai-development/computer-vision.svg"
    },
    {
      title: "Deep Learning",
      description: "Being a premier artificial intelligence software development company, we help you discover deep learning algorithm-enriched smart solutions. This further takes advantage of multi-layered neural network capabilities for improved facial recognition, automation, and business intelligence.",
      iconUrl: "https://www.hyperlinkinfosystem.com/assets/img/ai-development/deep-learning.svg"
    },
    {
      title: "Data Analytics",
      description: "Embark on a successful digital journey using the latest and authentic AI technologies utilized by the best leading AI development companies, adjusted to your business requirements. We enable our clients to recruit exceptional data scientists from a pool of pre-vetted, dedicated AI developers.",
      iconUrl: "https://www.hyperlinkinfosystem.com/assets/img/ai-development/data-analytics.svg"
    },
    {
      title: "Facial Recognition Software",
      description: "Being among the leading AI development companies, we harness our development capabilities to simplify complex security issues. By integrating facial recognition software for biometric authentication and access control, your company can vastly strengthen its security.",
      iconUrl: "https://www.hyperlinkinfosystem.com/assets/img/ai-development/facial-recognition-software.svg"
    },
    {
      title: "Machine Learning",
      description: "Unlock the hidden value within your corporate data. We engineer sophisticated Machine Learning solutions that identify complex patterns, adapt to new inputs autonomously, and optimize your most critical business processes for continuous operational improvement.",
      iconUrl: "https://www.hyperlinkinfosystem.com/assets/img/ai-development/machine-learning.svg"
    },
    {
      title: "Predictive Analysis",
      description: "Whether you need to empower your business, detect fraud, or forecast smartly, our independent AI development company's in-house team can provide unique predictive analytic solutions that are the best fit for your business model. We will help you on your smart choice path effortlessly.",
      iconUrl: "https://www.hyperlinkinfosystem.com/assets/img/ai-development/predictive-analysis.svg"
    }
  ]
}: AiCustomSolutionsProps) {
  const shouldReduceMotion = useReducedMotion();
  // Duplicate features array for seamless infinite scrolling
  const duplicatedFeatures = shouldReduceMotion ? features : [...features, ...features];

  return (
    <section className="section-spacing px-6 lg:px-12 bg-[#040B16] relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto bg-[#0a1120] border border-white/5 rounded-[2rem] p-6 md:p-10 lg:p-12 shadow-2xl relative z-10">
        
        {/* Top: Title & Description */}
        <div className="max-w-4xl mx-auto text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6 leading-tight tracking-tight">
            {title} <span className="text-cyan-400">{highlightText}</span> {titleSuffix}
          </h2>
          <p className="text-slate-300 text-[15px] lg:text-lg leading-relaxed text-justify">
            {description}
          </p>
        </div>

        {/* Middle: Image */}
        <div className="relative w-full max-w-5xl mx-auto mb-16 group flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <img 
            src={imageSrc} 
            alt="AI Accessibility" 
            loading="lazy"
            decoding="async"
            className="w-full h-auto max-h-[600px] object-contain rounded-3xl shadow-2xl relative z-10 border border-white/5 group-hover:scale-[1.02] transition-transform duration-700" 
          />
        </div>

        {/* Bottom: Content & Capabilities Marquee */}
        <div className="flex flex-col justify-center overflow-hidden">
          {/* Infinite Marquee Container */}
          <div className="relative flex overflow-hidden w-full pb-6 mask-image-fade">
            <style>{`
              .mask-image-fade {
                mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
              }
            `}</style>
            
            <motion.div 
              className={`flex gap-6 ${shouldReduceMotion ? 'flex-wrap justify-center' : 'w-max'}`}
              animate={shouldReduceMotion ? undefined : { x: ["0%", "-50%"] }}
              transition={{ ease: "linear", duration: 35, repeat: Infinity }}
            >
              {duplicatedFeatures.map((feature, i) => {
                const isCyan = i % 2 === 0;
                
                return (
                  <div 
                    key={i} 
                    className="w-[280px] lg:w-[320px] shrink-0 flex flex-col group bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-slate-400 p-8 rounded-3xl transition-all duration-300 shadow-lg relative overflow-hidden"
                  >
                    {/* Subtle hover gradient background */}
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${
                      isCyan ? 'from-cyan-500 to-transparent' : 'from-blue-500 to-transparent'
                    }`}></div>

                    <div className="mb-6 relative z-10">
                      <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg ${
                        isCyan 
                          ? 'bg-cyan-500/10 border-cyan-500/30 group-hover:bg-cyan-500/20 group-hover:border-cyan-400/50 group-hover:shadow-cyan-500/20' 
                          : 'bg-blue-500/10 border-blue-500/30 group-hover:bg-blue-500/20 group-hover:border-blue-400/50 group-hover:shadow-blue-500/20'
                      }`}>
                        <img 
                          src={feature.iconUrl} 
                          alt={feature.title} 
                          loading="lazy"
                          decoding="async"
                          className="w-7 h-7 object-contain drop-shadow-md" 
                          style={{ filter: isCyan ? 'drop-shadow(0 0 8px rgba(6,182,212,0.5))' : 'drop-shadow(0 0 8px rgba(59,130,246,0.5))' }}
                        />
                      </div>
                    </div>
                    
                    <h3 className={`text-xl font-bold text-white mb-4 relative z-10 transition-colors duration-300 ${
                      isCyan ? 'group-hover:text-cyan-300' : 'group-hover:text-blue-300'
                    }`}>
                      {feature.title}
                    </h3>
                    
                    <p className="text-slate-400 text-sm leading-relaxed relative z-10 group-hover:text-slate-300 transition-colors duration-300 text-justify">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
