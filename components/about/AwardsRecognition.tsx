"use client";
import { motion } from 'motion/react';
import { Trophy, Award, Medal, ShieldCheck, CheckCircle } from 'lucide-react';

const awards = [
  {
    year: "2024",
    title: "Best Enterprise IT Provider",
    org: "Global Tech Excellence Awards",
    icon: Trophy,
    desc: "Recognized for delivering scalable cloud infrastructure to Fortune 500 companies with 99.99% uptime."
  },
  {
    year: "2023",
    title: "Top B2B Development Agency",
    org: "Clutch Global Leaders",
    icon: Award,
    desc: "Awarded based on exceptional client reviews, verified portfolio, and market presence in software development."
  },
  {
    year: "2023",
    title: "ISO 27001 Certified",
    org: "Information Security Standard",
    icon: ShieldCheck,
    desc: "Achieved international certification for rigorous information security management and data protection protocols."
  },
  {
    year: "2022",
    title: "Fastest Growing Tech Firm",
    org: "Economic Times Innovation",
    icon: Medal,
    desc: "Awarded for 300% YoY growth and pioneering integration of AI within traditional enterprise systems."
  }
];

export default function AwardsRecognition() {
  return (
    <section className="section-spacing px-6 lg:px-12 relative bg-slate-50 overflow-hidden">
      {/* Background blueprint lines */}
      <div className="absolute inset-0 bg-blueprint-lines opacity-40 pointer-events-none" />

      <div className="max-w-[1320px] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 text-blue-600 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Trophy size={14} />
            <span>Recognized Excellence</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-[#111827] font-heading tracking-tight mb-6"
          >
            Awards & <span className="text-blue-600">Accreditations</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#6B7280] font-normal leading-relaxed"
          >
            Our commitment to engineering perfection and client success has been consistently recognized by global industry authorities and security standard organizations.
          </motion.p>
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {awards.map((award, idx) => {
            const Icon = award.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card bg-white p-8 rounded-[32px] border border-[rgba(41,98,255,0.08)] hover:-translate-y-2 hover:border-blue-600/40 hover:shadow-[0_20px_40px_rgba(41,98,255,0.12)] transition-all duration-400 group relative overflow-hidden flex flex-col h-full"
              >
                {/* Glowing Background effect on hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-bl-[100px] -z-10 group-hover:bg-blue-600/10 transition-colors duration-500" />
                
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-blue-600/10 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm group-hover:scale-110">
                    <Icon size={26} className="stroke-[1.75]" />
                  </div>
                  <span className="text-sm font-bold text-[#6B7280] group-hover:text-blue-600 transition-colors">
                    {award.year}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#111827] font-heading mb-2 leading-tight">
                    {award.title}
                  </h3>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-4">
                    {award.org}
                  </p>
                  <p className="text-[#6B7280] text-sm leading-relaxed">
                    {award.desc}
                  </p>
                </div>
                
                <div className="mt-6 flex items-center gap-2">
                  <CheckCircle size={14} className="text-[#10B981]" />
                  <span className="text-xs font-semibold text-[#111827]">Verified Accreditation</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
