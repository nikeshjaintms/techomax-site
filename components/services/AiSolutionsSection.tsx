import React from 'react';
import { Bot, Settings, LineChart, Zap, Cloud, Link as LinkIcon, Users, Brain, Code, RefreshCw, Shield, ClipboardList, Target, Layers, ShieldAlert, Sliders, Image as ImageIcon, Database, Search, Map, Monitor, Network, ThumbsUp, Minimize, Terminal, Server, Smartphone, Heart, Mic, Eye, UserCheck, FileText, TrendingUp, Folder, Tag, Globe, ShieldCheck, Lock, FileSearch, Video, Activity, SplitSquareHorizontal, Sparkle, Cpu, Briefcase, MessageSquare } from 'lucide-react';
import { Icon } from '@iconify/react';

// Fallback icons map if string icons are passed
export const defaultIconMap: Record<string, any> = {
  Settings, LineChart, Zap, Cloud, Bot, Link: LinkIcon, Users, Brain, Code, RefreshCw, Shield, ClipboardList, Target, Layers, ShieldAlert, Sliders, Image: ImageIcon, Database, Search, Map, Monitor, Network, ThumbsUp, Minimize, Terminal, Server, Smartphone, Heart, Mic, Eye, UserCheck, FileText, TrendingUp, Folder, Tag, Globe, ShieldCheck, Lock, FileSearch, Video, Activity, SplitSquareHorizontal, Sparkle, Cpu, Briefcase, MessageSquare
};

export interface AiCapability {
  title: string;
  description: string;
  icon: string | React.ElementType;
}

interface AiSolutionsSectionProps {
  sectionTitle: string;
  highlightedText?: string;
  titleSuffix?: string;
  introduction: string;
  imageSrc: string;
  capabilities: AiCapability[];
  iconMap?: Record<string, any>;
}

export default function AiSolutionsSection({
  sectionTitle,
  highlightedText,
  titleSuffix,
  introduction,
  imageSrc,
  capabilities,
  iconMap = defaultIconMap
}: AiSolutionsSectionProps) {

  return (
    <section className="bg-slate-50 section-spacing px-4 sm:px-6 lg:px-12 relative">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-24 relative z-10">

        {/* Left Content - ~40% width */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-3xl lg:text-[42px] font-bold text-slate-900 mb-6 leading-[1.15] tracking-tight transition-all duration-700 opacity-0 translate-y-8 animate-[fadeUp_0.7s_ease-out_forwards]">
              {sectionTitle}{' '}
              {highlightedText && <span className="text-blue-600">{highlightedText}</span>}
              {titleSuffix && ` ${titleSuffix}`}
            </h2>

            <p className="text-slate-600 text-lg leading-relaxed mb-10 opacity-0 translate-y-8 animate-[fadeUp_0.7s_ease-out_0.2s_forwards]">
              {introduction}
            </p>

            <div className="relative w-full rounded-[24px] overflow-hidden shadow-xl border border-slate-200/60 opacity-0 animate-[fadeUp_0.7s_ease-out_0.4s_forwards]">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent z-10 opacity-60 mix-blend-multiply"></div>
              <img
                src={imageSrc}
                alt={sectionTitle}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain rounded-[24px] transform hover:scale-105 transition-transform duration-1000 ease-out"
              />
            </div>
          </div>
        </div>

        {/* Right Content - Capability Grid ~60% width */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 lg:gap-y-12">
            {capabilities.map((cap, idx) => {

              // Resolve icon component
              let IconComp: React.ElementType = Bot;
              if (typeof cap.icon === 'string') {
                IconComp = iconMap[cap.icon] || Bot;
              } else if (cap.icon) {
                IconComp = cap.icon as React.ElementType;
              }

              // Divider classes for mobile and desktop
              const dividerClasses = `
                pt-8 border-t border-slate-200 
                ${idx < 1 ? 'border-t-0 pt-0' : ''} 
                md:pt-0 md:border-t-0 
                ${idx >= 2 ? 'md:pt-10 md:border-t md:border-slate-200' : ''}
              `;

              return (
                <div
                  key={idx}
                  className={`flex flex-col relative group opacity-0 translate-y-8`}
                  style={{ animation: `fadeUp 0.6s ease-out ${0.3 + idx * 0.1}s forwards` }}
                >
                  <div className={dividerClasses}>
                    <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-6 shadow-md transition-transform duration-300 group-hover:scale-110">
                      <IconComp size={28} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-[20px] font-bold text-slate-900 mb-3 tracking-wide group-hover:text-blue-600 transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-slate-600 text-[15px] leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}} />
    </section>
  );
}
