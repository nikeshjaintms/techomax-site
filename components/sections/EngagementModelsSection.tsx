"use client";
import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Clock, Briefcase, Handshake, CheckCircle2 } from "lucide-react";

export default function EngagementModelsSection() {
  const models = [
    {
      title: "Fixed Price Project",
      icon: <Briefcase className="w-8 h-8 text-blue-600" />,
      bestFor: "Well-defined projects with clear requirements and scope.",
      description: "We deliver your project within a set timeframe and budget. Ideal for MVPs or specific feature developments where requirements are strictly mapped out.",
      features: ["Predictable budget", "Guaranteed delivery timeline", "Low financial risk", "Fixed scope"],
      delay: 0.1,
    },
    {
      title: "Dedicated Team",
      icon: <UsersIcon className="w-8 h-8 text-blue-600" />,
      bestFor: "Long-term projects requiring continuous development and scaling.",
      description: "Hire our elite engineers to work exclusively on your product as an extension of your in-house team. Full control over the development process.",
      features: ["Direct team management", "Highly scalable resources", "Deep product knowledge", "Flexible priorities"],
      delay: 0.2,
    },
    {
      title: "Time & Material",
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      bestFor: "Evolving projects where scope and requirements may change.",
      description: "Pay only for the hours worked and resources used. Provides maximum flexibility to adapt to market feedback and change direction as needed.",
      features: ["Maximum flexibility", "Adaptable scope", "Pay for actual work done", "Agile methodology"],
      delay: 0.3,
    },
  ];

  return (
    <section className="section-spacing px-6 lg:px-12 bg-slate-50 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <span className="section-subtitle">
            <span className="w-2 h-2 rounded-full bg-blue-600 inline-block mr-1" />
            ENGAGEMENT MODELS
          </span>
          <h2 className="section-title mb-4">
            Flexible Ways to Partner With Us
          </h2>
          <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto">
            We offer adaptable collaboration models designed to fit your unique business goals, budget, and timeline requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {models.map((model) => (
            <motion.div
              key={model.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: model.delay }}
              className="bg-white rounded-3xl p-8 lg:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:border-blue-100 transition-all duration-300 flex flex-col h-full group"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                {model.icon}
              </div>
              
              <h3 className="text-2xl font-bold font-heading text-slate-800 mb-3">
                {model.title}
              </h3>
              
              <p className="text-sm font-semibold text-blue-600 mb-4 px-3 py-1.5 bg-blue-50 inline-block rounded-2xl w-fit max-w-full">
                Best for: {model.bestFor}
              </p>
              
              <p className="text-slate-500 text-base leading-relaxed mb-8 flex-grow">
                {model.description}
              </p>
              
              <div className="space-y-3 mb-8">
                {model.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
              
              <Link
                href="/contact"
                className="w-full py-4 rounded-xl font-bold text-sm bg-slate-50 text-slate-800 hover:bg-blue-600 hover:text-white transition-all duration-300 text-center block"
              >
                Choose This Model
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
