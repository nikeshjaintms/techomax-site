"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Calendar, Clock, BookOpen } from "lucide-react";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";

export default function ResourcesPage() {
  const articles = PORTFOLIO_ITEMS.map((project, index) => ({
    id: project.id,
    title: project.title,
    description: project.description,
    category: project.category,
    date: project.industry,
    readTime: project.metrics?.[0] ? `${project.metrics[0].value} ${project.metrics[0].label}` : "Case Study",
    image: project.image,
    featured: index === 0,
  }));

  const featuredArticle = articles.find(a => a.featured);
  const regularArticles = articles.filter(a => !a.featured);

  return (
    <div className="flex flex-col min-h-screen pt-[80px] lg:pt-[118px] bg-white">
      {/* Premium Hero */}
      <section className="section-spacing px-6 lg:px-12 relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-blue-50 to-transparent rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10 text-center mb-16">
          <span className="section-subtitle justify-center">
            <span className="w-2 h-2 rounded-full bg-blue-600 inline-block mr-1" />
            INSIGHTS & RESOURCES
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-slate-800 tracking-tight mb-6">
            Knowledge for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-[#3CCBFF]">Digital Leaders</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto">
            Explore our expert perspectives on software engineering, technology trends, and business transformation.
          </p>
        </div>

        {/* Featured Article */}
        {featuredArticle && (
          <div className="max-w-[1400px] mx-auto mb-20">
            <Link href={`/case-studies/${featuredArticle.id}`} className="group flex flex-col lg:flex-row bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl hover:border-blue-100 transition-all duration-500">
              <div className="lg:w-3/5 h-64 sm:h-96 lg:h-auto relative overflow-hidden">
                <Image
                  src={featuredArticle.image}
                  alt={featuredArticle.title} 
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="lg:w-2/5 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 font-bold text-xs uppercase tracking-widest rounded-full mb-6 w-max border border-blue-100">
                  {featuredArticle.category}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-800 mb-6 group-hover:text-blue-600 transition-colors">
                  {featuredArticle.title}
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed mb-8">
                  {featuredArticle.description}
                </p>
                <div className="flex items-center gap-6 text-sm font-semibold text-slate-400 mb-8">
                  <span className="flex items-center gap-2"><Calendar size={16} /> {featuredArticle.date}</span>
                  <span className="flex items-center gap-2"><Clock size={16} /> {featuredArticle.readTime}</span>
                </div>
                <div className="inline-flex items-center gap-2 text-blue-600 font-bold group-hover:gap-3 transition-all">
                  Read Case Study <ArrowRight size={20} />
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Regular Articles Grid */}
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-bold font-heading text-slate-800 flex items-center gap-3">
              <BookOpen className="text-blue-600" />
              Latest Articles
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href={`/case-studies/${article.id}`} className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-100 transition-all duration-500 h-full">
                  <div className="h-56 relative overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title} 
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur text-blue-700 font-bold text-xs rounded-full shadow-sm">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <h4 className="text-xl font-bold font-heading text-slate-800 mb-4 group-hover:text-blue-600 transition-colors">
                      {article.title}
                    </h4>
                    <p className="text-slate-500 leading-relaxed mb-6 flex-grow">
                      {article.description}
                    </p>
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mt-auto pt-6 border-t border-slate-100">
                      <span className="flex items-center gap-1.5"><Calendar size={14} /> {article.date}</span>
                      <span className="flex items-center gap-1.5"><Clock size={14} /> {article.readTime}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
