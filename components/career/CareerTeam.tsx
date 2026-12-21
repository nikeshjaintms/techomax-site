"use client";
import React from 'react';
import Image from "next/image";
import { motion } from 'motion/react';
import { Linkedin, Sparkles } from 'lucide-react';

export default function CareerTeam() {
  const teamMembers = [
    {
      name: 'Rajesh Mehta',
      role: 'VP of Global Engineering',
      description:
        'Championing cloud scalability, architecture excellence, and R&D culture across our Bharuch HQ & global client squads.',
      avatarUrl:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      linkedinUrl: 'https://linkedin.com',
      badge: 'Engineering Leadership',
    },
    {
      name: 'Ananya Sharma',
      role: 'Principal Cloud Architect',
      description:
        'Leading microservices transformation, AWS cloud native infrastructures, and mentoring our high-velocity development squads.',
      avatarUrl:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      linkedinUrl: 'https://linkedin.com',
      badge: 'Cloud & System Design',
    },
    {
      name: 'Vikram Patel',
      role: 'Lead Full-Stack Engineer',
      description:
        'Architecting reactive Laravel 11 & Vue.js 3 ecosystems and building high-performance APIs for Fortune-500 enterprise platforms.',
      avatarUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      linkedinUrl: 'https://linkedin.com',
      badge: 'Full-Stack Architecture',
    },
    {
      name: 'Siddharth Rao',
      role: 'Head of AI & Automation',
      description:
        'Pioneering AI developer assistants, automation pipelines, and data-driven Python architectures that push industry boundaries.',
      avatarUrl:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      linkedinUrl: 'https://linkedin.com',
      badge: 'AI & Machine Learning',
    },
  ];

  return (
    <section className="section-spacing bg-slate-50 font-sans relative overflow-hidden">
      {/* Background visual accents */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1320px] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="section-subtitle justify-center">
            LEADERSHIP & MENTORS
          </div>
          <h2 className="section-title mb-5">
            Meet the Leaders Behind <span className="text-blue-gradient">Our Culture</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            When you join Techomax, you work alongside experienced architects and empathetic mentors dedicated to helping you do the best work of your career.
          </p>
        </div>

        {/* 4 Luxury Team Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl p-7 group relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-blue-600/40 hover:shadow-[0_20px_45px_rgba(18,59,143,0.15)] bg-white/95 flex flex-col justify-between"
            >
              {/* Top subtle hover gradient line */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* Circular Avatar with Luxury Gradient Ring */}
                <div className="relative w-24 h-24 mx-auto mb-6 rounded-full p-1 bg-gradient-to-tr from-[#2F6BFF] via-[#3CCBFF] to-white/60 shadow-lg group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={member.avatarUrl}
                    alt={member.name}
                    width={96}
                    height={96}
                    sizes="96px"
                    className="w-full h-full object-cover rounded-full bg-slate-800"
                  />
                  <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-slate-100 border border-blue-600/30 flex items-center justify-center text-blue-600 shadow-sm">
                    <Sparkles size={13} />
                  </div>
                </div>

                {/* Badge */}
                <div className="text-center mb-3">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-100 text-blue-600 border border-blue-600/20">
                    {member.badge}
                  </span>
                </div>

                {/* Name & Role */}
                <div className="text-center mb-4">
                  <h3 className="text-lg font-bold text-slate-800 font-heading group-hover:text-blue-600 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#64748B]">
                    {member.role}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-500 text-center leading-relaxed mb-6">
                  {member.description}
                </p>
              </div>

              {/* LinkedIn Bottom Bar */}
              <div className="pt-4 border-t border-slate-800/10 flex items-center justify-center">
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 hover:text-blue-600 text-xs font-semibold transition-all group-hover:border border-blue-600/20"
                >
                  <Linkedin size={15} className="text-blue-600" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
