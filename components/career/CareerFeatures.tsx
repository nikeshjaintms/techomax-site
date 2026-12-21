"use client";
import React from 'react';
import {
  Sparkles,
  TrendingUp,
  HeartHandshake,
  Users
} from 'lucide-react';

export default function CareerFeatures() {
  return (
    <section className="section-spacing bg-white font-sans relative">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        
        {/* Why Choose Techomax (Careers Edition) Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="section-subtitle justify-center">
            Engineered for Growth & Wellbeing
          </div>
          <h2 className="section-title mb-6">
            Why Build Your Career at <span className="text-blue-gradient">Techomax?</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-4xl mx-auto leading-relaxed">
            We combine the stability of an established global software enterprise with the fast-paced innovation of a modern startup. Here is how we empower our engineers to thrive every single day.
          </p>
        </div>

        {/* Features Grid - Exact UI style match with About page MissionVision component */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Card 1: Innovative Environment */}
          <div className="glass-card rounded-2xl p-8 group relative overflow-hidden transition-all duration-300 hover:border-blue-600/30 hover:shadow-[0_16px_40px_rgba(18,59,143,0.1)]">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-slate-800 font-heading group-hover:text-blue-600 transition-colors duration-300">
                Innovative Environment
              </h3>
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-[rgba(18,59,143,0.08)] flex items-center justify-center text-blue-600 group-hover:bg-[#123B8F] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                <Sparkles size={24} strokeWidth={1.5} />
              </div>
            </div>
            <div className="h-[1px] w-full bg-slate-800/10 mb-6" />
            <p className="text-slate-500 leading-relaxed text-sm">
              Thrive in an R&D-driven atmosphere where experimentation is celebrated. We equip our teams with the latest hardware, AI developer assistants, and cloud environments to transform bold ideas into enterprise reality.
            </p>
          </div>

          {/* Card 2: Career Growth */}
          <div className="glass-card rounded-2xl p-8 group relative overflow-hidden transition-all duration-300 hover:border-blue-600/30 hover:shadow-[0_16px_40px_rgba(18,59,143,0.1)]">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-slate-800 font-heading group-hover:text-blue-600 transition-colors duration-300">
                Career Growth
              </h3>
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-[rgba(18,59,143,0.08)] flex items-center justify-center text-blue-600 group-hover:bg-[#123B8F] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                <TrendingUp size={24} strokeWidth={1.5} />
              </div>
            </div>
            <div className="h-[1px] w-full bg-slate-800/10 mb-6" />
            <p className="text-slate-500 leading-relaxed text-sm">
              Clear, merit-based career progression ladders from Junior Engineer to Principal Architect or Engineering Leader. We invest heavily in mentorship, structured coaching, and personalized professional growth plans.
            </p>
          </div>

          {/* Card 3: Work-Life Balance */}
          <div className="glass-card rounded-2xl p-8 group relative overflow-hidden transition-all duration-300 hover:border-blue-600/30 hover:shadow-[0_16px_40px_rgba(18,59,143,0.1)]">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-slate-800 font-heading group-hover:text-blue-600 transition-colors duration-300">
                Work-Life Balance
              </h3>
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-[rgba(18,59,143,0.08)] flex items-center justify-center text-blue-600 group-hover:bg-[#123B8F] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                <HeartHandshake size={24} strokeWidth={1.5} />
              </div>
            </div>
            <div className="h-[1px] w-full bg-slate-800/10 mb-6" />
            <p className="text-slate-500 leading-relaxed text-sm">
              We believe high-velocity engineering requires well-rested minds. Enjoy flexible working hours, outcome-focused schedules, and generous paid time off designed to support your personal well-being and family life.
            </p>
          </div>

          {/* Card 4: Team Collaboration */}
          <div className="glass-card rounded-2xl p-8 group relative overflow-hidden transition-all duration-300 hover:border-blue-600/30 hover:shadow-[0_16px_40px_rgba(18,59,143,0.1)]">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-slate-800 font-heading group-hover:text-blue-600 transition-colors duration-300">
                Team Collaboration
              </h3>
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-[rgba(18,59,143,0.08)] flex items-center justify-center text-blue-600 group-hover:bg-[#123B8F] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                <Users size={24} strokeWidth={1.5} />
              </div>
            </div>
            <div className="h-[1px] w-full bg-slate-800/10 mb-6" />
            <p className="text-slate-500 leading-relaxed text-sm">
              Work in agile, cross-functional squads where designers, full-stack developers, and QA specialists share ownership, celebrate milestones, and learn from one another through transparent peer code reviews.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
