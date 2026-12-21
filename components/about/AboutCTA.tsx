"use client";
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import WaveLinesBackground from '@/components/common/WaveLinesBackground';

export default function AboutCTA({ onStartProject }: { onStartProject?: () => void }) {
  const router = useRouter();
  const handleClick = () => {
    if (onStartProject) {
      onStartProject();
    } else {
      router.push('/contact');
    }
  };
  return (
    <section className="section-spacing px-5 sm:px-6 md:px-16 lg:px-20 relative bg-slate-50 overflow-hidden font-sans">
      {/* Concentric Wave Vector Background */}
      <WaveLinesBackground strokeColor="#2563EB" />

      <div className="max-w-[900px] mx-auto text-center relative z-10 glass-card rounded-[28px] sm:rounded-[32px] p-7 sm:p-12 md:p-16 border border-blue-600/20 shadow-[0_20px_60px_rgba(18,59,143,0.08)]">
        <h2 className="section-title mb-6">
          Ready to turn your idea into <br />
          <span className="text-blue-gradient">reality?</span>
        </h2>
        <p className="text-lg sm:text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto mb-10">
          Partner with Techomax to transform your engineering roadmap, deploy intelligent software, and achieve unprecedented business growth.
        </p>
        <button
          onClick={handleClick}
          className="btn-primary-luxury group inline-flex items-center justify-center"
        >
          <span>Start Your Project</span>
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform ml-2" />
        </button>
      </div>
    </section>
  );
}
