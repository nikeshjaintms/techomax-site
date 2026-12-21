"use client";
import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Zap, ShieldCheck, TrendingUp, Users } from "lucide-react";

export default function ClientSuccessSection() {
  const successOutcomes = [
    {
      title: "Faster Workflows",
      description: "Optimized operational processes that reduce manual effort and accelerate daily tasks.",
      icon: <Zap className="w-6 h-6 text-[#2962FF]" />,
    },
    {
      title: "Better User Experience",
      description: "Human-centric designs that improve engagement, retention, and overall customer satisfaction.",
      icon: <Users className="w-6 h-6 text-[#2962FF]" />,
    },
    {
      title: "Scalable Infrastructure",
      description: "Future-proof architectures built on cloud technologies to handle exponential business growth.",
      icon: <TrendingUp className="w-6 h-6 text-[#2962FF]" />,
    },
    {
      title: "Enhanced Security",
      description: "Enterprise-grade security implementations ensuring data protection and regulatory compliance.",
      icon: <ShieldCheck className="w-6 h-6 text-[#2962FF]" />,
    },
  ];

  return (
    <section className="section-spacing px-6 lg:px-12 bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-100/50 to-transparent rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-subtitle">
              <span className="w-2 h-2 rounded-full bg-blue-600 inline-block mr-1" />
              MEASURABLE RESULTS
            </span>
            <h2 className="section-title mb-6">
              Engineering Outcomes That Drive Business Growth
            </h2>
            <p className="text-base sm:text-lg text-slate-500 mb-8 max-w-lg leading-relaxed">
              We don't just build software; we engineer solutions that deliver tangible business value. Our focus remains on creating digital products that improve efficiency, delight users, and drive long-term profitability.
            </p>
            <Link href="/case-studies" className="btn-primary-luxury">
              <span>View Our Case Studies</span>
            </Link>
          </motion.div>

          {/* Right Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {successOutcomes.map((outcome, index) => (
              <motion.div
                key={outcome.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
                  {outcome.icon}
                </div>
                <h3 className="text-xl font-bold font-heading text-slate-800 mb-3">
                  {outcome.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {outcome.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
