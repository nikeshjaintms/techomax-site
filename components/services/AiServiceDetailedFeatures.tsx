import React from 'react';
import Image from "next/image";
import { LucideIcon, BrainCircuit, Eye, MessageSquare, Bot, Cpu, LineChart, Network, Sparkles } from 'lucide-react';

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface Props {
  serviceTitle: string;
  features: Feature[];
  iconMap: Record<string, LucideIcon>;
}

export default function AiServiceDetailedFeatures({ serviceTitle, features, iconMap }: Props) {
  // Display up to 8 features for a more comprehensive overview
  const displayFeatures = features.slice(0, 8);

  const getServiceIcon = (title: string) => {
    const t = title.toLowerCase();
    const props = { className: "text-white w-12 h-12", strokeWidth: 1.5 };
    if (t.includes('vision')) return <Eye {...props} />;
    if (t.includes('language') || t.includes('nlp')) return <MessageSquare {...props} />;
    if (t.includes('generative')) return <Sparkles {...props} />;
    if (t.includes('predictive') || t.includes('analytics')) return <LineChart {...props} />;
    if (t.includes('autonomous') || t.includes('agent')) return <Bot {...props} />;
    if (t.includes('adaptive')) return <Network {...props} />;
    return <BrainCircuit {...props} />;
  };

  return (
    <section className="bg-white text-slate-900 section-spacing px-4 sm:px-6 lg:px-12 relative z-10 overflow-x-hidden">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        
        {/* Left Column */}
        <div className="lg:col-span-5 relative">
          <div className="lg:sticky lg:top-32 pb-4 lg:pb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight tracking-tight text-slate-900">
              Get Our Customize <br />
              <span className="text-blue-600">{serviceTitle}</span> {serviceTitle.toLowerCase().includes('services') ? '' : 'Services'}
            </h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed max-w-md">
              We offer highly customizable and technically robust {serviceTitle} tailored to your business objectives and technical environment. Our services include:
            </p>
            
            {/* Premium Animated UI Graphic or Generative AI Images */}
            {serviceTitle.toLowerCase().includes('generative') ? (
              <div className="w-full max-w-[450px] aspect-square relative flex items-center justify-center mx-auto lg:mx-0 mt-8 lg:mt-0">
                {/* Background ambient glows */}
                <div className="absolute inset-0 bg-blue-100 rounded-[3rem] blur-[80px] opacity-70 z-0"></div>
                
                {/* Image 1 (Back) */}
                <div className="absolute top-0 right-0 w-[80%] rounded-3xl overflow-hidden shadow-[0_20px_50px_-12px_rgba(37,99,235,0.2)] border border-slate-200/60 group z-10 transition-transform duration-700 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(37,99,235,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 duration-500"></div>
                  <Image src="/images/ai_integration.jpg" alt="Generative AI Integration" width={800} height={600} sizes="(max-width: 768px) 80vw, 36vw" className="w-full aspect-[4/3] object-cover transform group-hover:scale-105 transition-transform duration-700" />
                </div>
                
                {/* Image 2 (Front/Bottom Left) */}
                <div className="absolute bottom-4 left-0 w-[75%] rounded-3xl overflow-hidden shadow-[0_20px_50px_-12px_rgba(37,99,235,0.4)] border-[6px] border-white group z-20 transition-transform duration-700 hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(37,99,235,0.5)]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 duration-500"></div>
                  <Image src="/images/ai_neural_face.jpg" alt="Neural AI Face" width={800} height={600} sizes="(max-width: 768px) 80vw, 36vw" className="w-full aspect-[4/3] object-cover transform group-hover:scale-105 transition-transform duration-700" />
                </div>
                
                {/* Floating Badge Top Left */}
                <div className="absolute top-6 left-2 lg:-left-8 z-30 bg-white/90 backdrop-blur-md p-3 sm:p-4 rounded-xl border border-slate-100 shadow-[0_15px_30px_-5px_rgba(0,0,0,0.15)] flex items-center gap-3 sm:gap-4 animate-[bounce_4s_ease-in-out_infinite]">
                   <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center shadow-inner">
                     <Sparkles className="w-5 h-5 text-white" />
                   </div>
                   <div className="flex flex-col">
                     <span className="text-[11px] uppercase tracking-wider text-slate-500 font-bold mb-0.5">Model Status</span>
                     <span className="text-sm font-bold text-slate-800">Trained & Active</span>
                   </div>
                </div>

                {/* Floating Badge Bottom Right */}
                <div className="absolute bottom-8 right-2 lg:-right-8 z-30 bg-white/90 backdrop-blur-md p-3 sm:p-4 rounded-xl border border-slate-100 shadow-[0_15px_30px_-5px_rgba(0,0,0,0.15)] flex gap-3 sm:gap-4 items-center animate-[bounce_5s_ease-in-out_infinite]" style={{ animationDelay: '1s' }}>
                   <div className="w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_12px_rgba(52,211,153,0.9)] animate-pulse"></div>
                   <div className="flex flex-col">
                     <span className="text-[11px] uppercase tracking-wider text-slate-500 font-bold mb-0.5">Generation Speed</span>
                     <span className="text-sm font-bold text-slate-800">&lt; 150ms / token</span>
                   </div>
                </div>
              </div>
            ) : (
              <div className="w-full max-w-[450px] aspect-square relative flex items-center justify-center mx-auto lg:mx-0 mt-8 lg:mt-0">
                
                {/* Background ambient glows */}
                <div className="absolute inset-0 bg-blue-50 rounded-full blur-[80px] opacity-70"></div>
                <div className="absolute top-10 right-10 w-40 h-40 bg-purple-100 rounded-full blur-[60px] opacity-60"></div>
                <div className="absolute bottom-10 left-10 w-48 h-48 bg-cyan-100 rounded-full blur-[70px] opacity-60"></div>

                {/* Main Central Card */}
                <div className="relative z-10 w-[70%] aspect-square bg-white/70 backdrop-blur-xl rounded-[2rem] border border-white shadow-[0_20px_50px_-12px_rgba(37,99,235,0.15)] flex flex-col items-center justify-center group hover:scale-[1.02] transition-transform duration-500">
                  
                  {/* Animated Pulse Rings */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className="w-28 h-28 border border-blue-200 rounded-full animate-ping opacity-20"></div>
                  </div>
                  
                  {/* Icon Container */}
                  <div className="relative z-20 w-24 h-24 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl shadow-[0_15px_35px_rgba(37,99,235,0.4)] flex items-center justify-center group-hover:shadow-[0_20px_40px_rgba(37,99,235,0.5)] transition-shadow duration-500">
                    <div className="absolute inset-0 rounded-2xl border border-white/20"></div>
                    {getServiceIcon(serviceTitle)}
                  </div>

                  {/* Title below icon */}
                  <h3 className="mt-8 font-bold text-slate-800 tracking-wide text-lg font-heading">AI Engine</h3>
                  <p className="text-slate-500 text-sm mt-1">Real-time processing</p>

                </div>

                {/* Floating Badge Top Right */}
                <div className="absolute top-10 right-2 lg:-right-8 z-20 bg-white p-3 sm:p-4 rounded-xl border border-slate-100 shadow-[0_15px_30px_-5px_rgba(0,0,0,0.1)] flex items-center gap-3 sm:gap-4 animate-[bounce_4s_ease-in-out_infinite]">
                   <div className="w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_12px_rgba(52,211,153,0.9)] animate-pulse"></div>
                   <div className="flex flex-col">
                     <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-0.5">Status</span>
                     <span className="text-sm font-bold text-slate-800">Online & Active</span>
                   </div>
                </div>

                {/* Floating Badge Bottom Left */}
                <div className="absolute bottom-16 -left-4 lg:-left-8 z-20 bg-white p-4 rounded-xl border border-slate-100 shadow-[0_15px_30px_-5px_rgba(0,0,0,0.1)] flex gap-4 items-center animate-[bounce_5s_ease-in-out_infinite]" style={{ animationDelay: '1s' }}>
                   <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center border border-blue-100/50">
                     <LineChart className="w-5 h-5" />
                   </div>
                   <div className="flex flex-col">
                     <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-0.5">Accuracy</span>
                     <span className="text-sm font-bold text-slate-800">99.9% Precision</span>
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (Grid of Features) */}
        <div className="lg:col-span-7 flex flex-col justify-start pt-4 lg:pt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {displayFeatures.map((feature, idx) => {
              const Icon = iconMap[feature.icon] || iconMap['Bot'];
              return (
                <div key={`feature-${idx}`} className="flex flex-col items-start group">
                  <div className="w-14 h-14 bg-blue-50/50 group-hover:bg-blue-600 transition-colors duration-300 border border-blue-100 group-hover:border-blue-600 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:text-white shadow-sm group-hover:shadow-[0_10px_25px_-5px_rgba(37,99,235,0.4)] group-hover:-translate-y-1 transform">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
