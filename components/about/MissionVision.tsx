"use client";
import { Palette, MonitorSmartphone, ShieldCheck, Target } from 'lucide-react';

export default function MissionVision() {
  return (
    <section className="section-spacing bg-white font-sans">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Why Choose Us Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="section-subtitle justify-center">
            Engineered for Precision & Performance
          </div>
          <h2 className="section-title mb-6">
            Why <span className="text-blue-gradient">Choose Techomax?</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-4xl mx-auto leading-relaxed">
            We bring expertise, agility, and a client-first approach to every project. As your dedicated IT partners, we focus on engineering robust, high-performance web products, AI integrations, and scalable enterprise solutions that future-proof your business.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Card 1 */}
          <div className="glass-card rounded-2xl p-8 group relative overflow-hidden transition-all duration-300 hover:border-blue-600/30 hover:shadow-[0_16px_40px_rgba(18,59,143,0.1)]">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-slate-800 font-heading group-hover:text-blue-600 transition-colors duration-300">Elite Tech Experts</h3>
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-[rgba(18,59,143,0.08)] flex items-center justify-center text-blue-600 group-hover:bg-[#123B8F] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                <Palette size={24} strokeWidth={1.5} />
              </div>
            </div>
            <div className="h-[1px] w-full bg-slate-800/10 mb-6" />
            <p className="text-slate-500 leading-relaxed text-sm">
              Our senior developers, UI/UX specialists, and cloud architects bring deep engineering rigor to every engagement—combining modern tooling, AI capabilities, and clean code practices to build products that last.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-card rounded-2xl p-8 group relative overflow-hidden transition-all duration-300 hover:border-blue-600/30 hover:shadow-[0_16px_40px_rgba(18,59,143,0.1)]">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-slate-800 font-heading group-hover:text-blue-600 transition-colors duration-300">End-to-End Delivery</h3>
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-[rgba(18,59,143,0.08)] flex items-center justify-center text-blue-600 group-hover:bg-[#123B8F] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                <MonitorSmartphone size={24} strokeWidth={1.5} />
              </div>
            </div>
            <div className="h-[1px] w-full bg-slate-800/10 mb-6" />
            <p className="text-slate-500 leading-relaxed text-sm">
              We take on ambitious product challenges across the full lifecycle—from architecture and UX design to engineering, cloud deployment, and ongoing scaling. Every layer works together seamlessly.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-card rounded-2xl p-8 group relative overflow-hidden transition-all duration-300 hover:border-blue-600/30 hover:shadow-[0_16px_40px_rgba(18,59,143,0.1)]">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-slate-800 font-heading group-hover:text-blue-600 transition-colors duration-300">Quality Driven Process</h3>
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-[rgba(18,59,143,0.08)] flex items-center justify-center text-blue-600 group-hover:bg-[#123B8F] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                <ShieldCheck size={24} strokeWidth={1.5} />
              </div>
            </div>
            <div className="h-[1px] w-full bg-slate-800/10 mb-6" />
            <p className="text-slate-500 leading-relaxed text-sm">
              Quality is engineered into every sprint. Automated QA suites, security reviews, and CI/CD pipelines are built into our workflow so your software launches reliably and scales without regressions.
            </p>
          </div>

          {/* Card 4 */}
          <div className="glass-card rounded-2xl p-8 group relative overflow-hidden transition-all duration-300 hover:border-blue-600/30 hover:shadow-[0_16px_40px_rgba(18,59,143,0.1)]">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-slate-800 font-heading group-hover:text-blue-600 transition-colors duration-300">Client Success First</h3>
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-[rgba(18,59,143,0.08)] flex items-center justify-center text-blue-600 group-hover:bg-[#123B8F] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                <Target size={24} strokeWidth={1.5} />
              </div>
            </div>
            <div className="h-[1px] w-full bg-slate-800/10 mb-6" />
            <p className="text-slate-500 leading-relaxed text-sm">
              When you partner with Techomax, your business objectives become our engineering targets. We focus on delivering scalable software that directly drives ROI, improves operational efficiency, and gives you a distinct competitive edge in the modern digital marketplace.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
