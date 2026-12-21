"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { ArrowRight, Filter } from "lucide-react";

const ALL_INDUSTRIES = ["All", "Healthcare", "FinTech", "E-Commerce", "Logistics", "Real Estate"];
const ALL_TECH = ["All", "React Native", "Next.js", "Python", "AWS", "Flutter"];

export default function CaseStudiesList() {
  const [activeIndustry, setActiveIndustry] = useState("All");
  const [activeTech, setActiveTech] = useState("All");

  const projects = [
    {
      id: "medicare-portal",
      title: "Telehealth Patient Portal",
      client: "MediCare Plus",
      description: "A comprehensive telemedicine application connecting 10,000+ patients with specialists via secure HIPAA-compliant video consultations.",
      industry: "Healthcare",
      technologies: ["React Native", "Node.js", "AWS MedConnect", "WebRTC"],
      challenge: "Legacy systems caused severe delays in patient onboarding and consultation booking.",
      impact: "Reduced wait times by 40% and increased daily consultations by 200%.",
      image: "https://images.unsplash.com/photo-1576091160550-2173ff9e5eb3?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "finpay-wallet",
      title: "Global Crypto Wallet",
      client: "FinPay Global",
      description: "A secure blockchain-based mobile wallet allowing instant cross-border transactions with zero hidden fees.",
      industry: "FinTech",
      technologies: ["Flutter", "Python", "Solidity", "PostgreSQL"],
      challenge: "High transaction fees and slow processing times in international transfers.",
      impact: "Processed $50M+ in transactions in Q1 with zero security breaches.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "shop-omni",
      title: "Omnichannel Retail Platform",
      client: "ShopOmni",
      description: "A highly scalable Next.js e-commerce platform featuring an AI recommendation engine and real-time inventory syncing.",
      industry: "E-Commerce",
      technologies: ["Next.js", "Shopify Plus", "Redis", "Elasticsearch"],
      challenge: "Cart abandonment rates were at 75% due to slow loading speeds and poor mobile UX.",
      impact: "Increased conversion rates by 35% and achieved perfect 100 Core Web Vitals.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "logi-track",
      title: "AI Fleet Management",
      client: "LogiTrack Solutions",
      description: "An advanced logistics dashboard providing real-time tracking, route optimization, and predictive maintenance alerts.",
      industry: "Logistics",
      technologies: ["React", "Python", "Google Maps API", "IoT"],
      challenge: "Fuel costs and vehicle downtimes were significantly reducing profit margins.",
      impact: "Reduced fuel consumption by 15% and predictive maintenance prevented 50+ major breakdowns.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8ed7c663e0?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchIndustry = activeIndustry === "All" || project.industry === activeIndustry;
    const matchTech = activeTech === "All" || project.technologies.includes(activeTech);
    return matchIndustry && matchTech;
  });

  return (
    <section className="section-spacing px-6 lg:px-12 max-w-[1400px] mx-auto w-full">
      {/* Filters */}
      <div className="mb-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-4 text-slate-700 font-bold font-heading">
          <Filter size={20} className="text-blue-600" />
          <span>Filter Projects</span>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6 w-full lg:w-auto">
          {/* Industry Filter */}
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Industry</span>
            <div className="flex flex-wrap gap-2">
              {ALL_INDUSTRIES.map(ind => (
                <button
                  key={ind}
                  onClick={() => setActiveIndustry(ind)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    activeIndustry === ind 
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" 
                      : "bg-slate-50 text-slate-600 hover:bg-blue-50"
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>

          <div className="w-px bg-slate-200 hidden md:block"></div>

          {/* Tech Filter */}
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Technology</span>
            <div className="flex flex-wrap gap-2">
              {ALL_TECH.map(tech => (
                <button
                  key={tech}
                  onClick={() => setActiveTech(tech)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    activeTech === tech 
                      ? "bg-slate-800 text-white shadow-md shadow-slate-800/20" 
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              className="group bg-white rounded-[24px] border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-500 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <div className="absolute inset-0 bg-slate-800/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur text-blue-700 font-bold text-xs rounded-full shadow-sm">
                    {project.industry}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 sm:p-10 flex flex-col flex-grow">
                <div className="mb-6">
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Client: {project.client}</p>
                  <Link href={`/case-studies/${project.id}`}>
                    <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-800 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h2>
                  </Link>
                </div>
                
                <p className="text-slate-600 leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase mb-2">The Challenge</p>
                    <p className="text-sm text-slate-700 font-medium">{project.challenge}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase mb-2">The Impact</p>
                    <p className="text-sm text-blue-700 font-bold">{project.impact}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-auto pt-6 border-t border-slate-100">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map(t => (
                      <span key={t} className="text-xs font-semibold text-slate-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-200/50">
                        {t}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-xs font-semibold text-slate-500 bg-slate-50 px-2 py-1 rounded-md border border-slate-200/50">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <Link 
                    href={`/case-studies/${project.id}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-20">
          <p className="text-xl font-bold text-slate-500">No projects found matching the selected filters.</p>
          <button 
            onClick={() => { setActiveIndustry("All"); setActiveTech("All"); }}
            className="mt-4 text-blue-600 font-bold hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}
    </section>
  );
}
