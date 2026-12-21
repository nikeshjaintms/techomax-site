"use client";
import { motion } from 'motion/react';
import { HeartPulse, GraduationCap, Factory, Landmark, ShoppingCart, Truck, Building2, Plane, Sparkles } from 'lucide-react';

const industries = [
  { name: "Healthcare", icon: HeartPulse, desc: "HIPAA-compliant telemedicine platforms & EHR systems." },
  { name: "Education", icon: GraduationCap, desc: "Interactive LMS and virtual classroom architectures." },
  { name: "Manufacturing", icon: Factory, desc: "IoT integration, supply chain & ERP software." },
  { name: "Finance & FinTech", icon: Landmark, desc: "Secure banking portals & blockchain ledgers." },
  { name: "Retail & E-commerce", icon: ShoppingCart, desc: "High-conversion headless commerce apps." },
  { name: "Logistics", icon: Truck, desc: "Real-time fleet tracking & inventory management." },
  { name: "Real Estate", icon: Building2, desc: "Property management & virtual tour integrations." },
  { name: "Travel & Hospitality", icon: Plane, desc: "Booking engines & personalized travel tech." },
];

export default function IndustriesWeServe() {
  return (
    <section className="section-spacing px-6 lg:px-12 relative bg-slate-50 overflow-hidden">
      {/* Subtle blueprint grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-[1320px] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 text-blue-600 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Sparkles size={14} />
            <span>Vertical Expertise</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-[#111827] font-heading tracking-tight mb-6"
          >
            Industries We <span className="text-blue-600">Empower</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#6B7280] font-normal leading-relaxed"
          >
            Delivering bespoke software architectures tailored to the unique regulatory and operational demands of global enterprise sectors.
          </motion.p>
        </div>

        {/* Industry Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group glass-card bg-white p-8 rounded-[32px] border border-[rgba(41,98,255,0.08)] hover:-translate-y-2 hover:border-blue-600/40 hover:shadow-[0_20px_40px_rgba(41,98,255,0.12)] transition-all duration-400 relative overflow-hidden"
              >
                {/* Glowing Top-Right accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#3CCBFF]/10 to-transparent rounded-bl-[100px] -z-10 group-hover:from-[#2962FF]/20 transition-colors duration-500" />
                
                <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-600/20 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm group-hover:scale-110 mb-6">
                  <Icon size={26} className="stroke-[1.5]" />
                </div>

                <h3 className="text-xl font-bold text-[#111827] font-heading mb-3 group-hover:text-blue-600 transition-colors">
                  {industry.name}
                </h3>
                
                <p className="text-[#6B7280] text-sm leading-relaxed font-normal">
                  {industry.desc}
                </p>
                
                {/* Bottom animated border line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[#2962FF] to-[#3CCBFF] group-hover:w-full transition-all duration-500 ease-out" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
