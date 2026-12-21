"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Terminal,
  Database,
  MapPin,
  Clock,
  ArrowRight,
  Search,
  CheckCircle2,
  X,
  Upload,
  Briefcase,
  Sparkles,
  Filter,
  BrainCircuit,
  Layers
} from 'lucide-react';

import { OPEN_POSITIONS, type CareerPosition } from '@/data/careers';

export interface JobPosition extends Omit<CareerPosition, 'iconKey'> {
  icon: React.ElementType;
}

const iconByKey: Record<CareerPosition['iconKey'], React.ElementType> = {
  code: Code2,
  terminal: Terminal,
  database: Database,
  sparkles: Sparkles,
  brain: BrainCircuit,
  layers: Layers,
};

const openPositionsData: JobPosition[] = OPEN_POSITIONS.map((pos) => ({
  ...pos,
  icon: iconByKey[pos.iconKey],
}));

export default function OpenPositions() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeJobModal, setActiveJobModal] = useState<JobPosition | null>(null);
  const [applySuccess, setApplySuccess] = useState<boolean>(false);
  const [applySubmitting, setApplySubmitting] = useState<boolean>(false);
  const [applyError, setApplyError] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    portfolio: '',
    coverNote: '',
  });

  const categories = ['All', 'AI & ML', 'Full Stack'];

  const filteredJobs = openPositionsData.filter((job) => {
    const matchesCategory =
      selectedCategory === 'All' || job.category === selectedCategory;
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.techStack.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJobModal) return;
    setApplySubmitting(true);
    setApplyError('');

    try {
      const response = await fetch('/api/career', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          position: activeJobModal.title,
          linkedinUrl: formData.portfolio.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to submit application.');
      }

      setApplySuccess(true);
      setTimeout(() => {
        setApplySuccess(false);
        setActiveJobModal(null);
        setFormData({
          name: '',
          email: '',
          phone: '',
          portfolio: '',
          coverNote: '',
        });
      }, 2500);
    } catch (err: unknown) {
      setApplyError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setApplySubmitting(false);
    }
  };

  return (
    <section
      id="open-positions"
      className="section-spacing bg-slate-50 font-sans relative overflow-hidden"
    >
      {/* Background glow accents */}


      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 flex flex-col items-center">
          <div className="section-subtitle justify-center">
            OPEN POSITIONS
          </div>
          <h2 className="section-title mb-5">
            Explore Exciting <span className="text-blue-gradient">Career Opportunities</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Are you ready to take your engineering career to the next level? Explore our open positions below and join a team passionate about technology, innovation, and global excellence.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12 pb-6 border-b border-slate-800/10">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-gradient text-white shadow-md shadow-[#2F6BFF]/25'
                    : 'bg-slate-50 text-[#64748B] hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
            />
            <input
              id="job-search-input"
              type="text"
              placeholder="Search by role, tech, or AI/ML..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-800/10 text-sm text-slate-800 placeholder-[#64748B] focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-slate-800"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Premium Job Cards List */}
        <div className="space-y-6">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job, idx) => {
              const IconComponent = job.icon;
              return (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card rounded-2xl p-6 sm:p-8 group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-600/30 hover:shadow-[0_20px_45px_rgba(18,59,143,0.12)] bg-white/95"
                >
                  {/* Animated Gradient Top Border */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    
                    {/* Left: Icon + Title + Badges + Description */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        {/* Job Icon */}
                        <div
                          className={`w-12 h-12 rounded-xl ${job.iconBg} ${job.iconColor} border border-[rgba(18,59,143,0.08)] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#123B8F] group-hover:bg-gradient-to-br group-hover:from-[#123B8F] group-hover:to-[#3B82F6] group-hover:text-white group-hover:border-transparent group-hover:shadow-md shrink-0`}
                        >
                          <IconComponent size={24} strokeWidth={1.8} />
                        </div>

                        {/* Title */}
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-800 font-heading group-hover:text-blue-600 transition-colors">
                          {job.title}
                        </h3>

                        {/* Location Badge */}
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-blue-600 text-xs font-semibold border border-blue-600/20">
                          <MapPin size={12} />
                          <span>{job.location}</span>
                        </div>

                        {/* Experience Badge */}
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold border border-amber-200">
                          <Clock size={12} />
                          <span>{job.experience}</span>
                        </div>
                      </div>

                      {/* Short Description */}
                      <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-5 max-w-3xl">
                        {job.shortDescription}
                      </p>

                      {/* Tech Stack Tags */}
                      <div className="flex flex-wrap items-center gap-2">
                        {job.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-50 text-slate-800 border border-slate-800/10 group-hover:border-blue-600/20 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right: Apply Now Button */}
                    <div className="flex lg:flex-col items-center justify-end shrink-0">
                      <button
                        onClick={() => setActiveJobModal(job)}
                        className="btn-primary-luxury group/btn px-6 py-3.5 text-sm sm:text-base w-full sm:w-auto text-center"
                      >
                        <span>Apply Now</span>
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover/btn:translate-x-1.5"
                        />
                      </button>
                    </div>

                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-16 rounded-2xl bg-slate-50 border border-slate-800/10">
              <Filter size={36} className="text-[#64748B] mx-auto mb-3" />
              <h4 className="text-lg font-bold text-slate-800 mb-1">
                No Positions Found
              </h4>
              <p className="text-sm text-[#64748B]">
                Try adjusting your search keywords or filter category.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* JOB DETAILS & APPLY INTERACTIVE MODAL */}
      <AnimatePresence>
        {activeJobModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-800/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-9 shadow-2xl border border-blue-600/20 my-auto"
            >
              {/* Close button */}
              <button
                onClick={() => setActiveJobModal(null)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-50 hover:bg-slate-100 text-[#64748B] hover:text-slate-800 flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>

              {/* Modal Header */}
              <div className="mb-6 pb-6 border-b border-slate-800/10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-blue-600 text-xs font-semibold">
                    {activeJobModal.category}
                  </span>
                  <span className="text-xs text-[#64748B] font-medium">
                    {activeJobModal.location}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-800 font-heading">
                  {activeJobModal.title}
                </h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-[#64748B]">
                  <span>Experience required: <strong className="text-slate-800">{activeJobModal.experience}</strong></span>
                  <span>•</span>
                  <span>Employment: <strong className="text-slate-800">Full-time</strong></span>
                </div>
              </div>

              {/* Modal Content / Responsibilities */}
              <div className="space-y-6 text-sm text-slate-500 leading-relaxed mb-8">
                <div>
                  <h4 className="text-base font-bold text-slate-800 font-heading mb-2">
                    About This Role
                  </h4>
                  {activeJobModal.fullDescription.map((desc, i) => (
                    <p key={i} className="mb-2">
                      {desc}
                    </p>
                  ))}
                </div>

                <div>
                  <h4 className="text-base font-bold text-slate-800 font-heading mb-3">
                    Key Responsibilities & Requirements
                  </h4>
                  <ul className="space-y-2">
                    {activeJobModal.responsibilities.map((req, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2
                          size={16}
                          className="text-blue-600 shrink-0 mt-0.5"
                        />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-base font-bold text-slate-800 font-heading mb-2.5">
                    Required Tech Stack
                  </h4>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeJobModal.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-blue-600 border border-blue-600/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Application Form */}
              <div className="pt-6 border-t border-slate-800/10">
                <h4 className="text-lg font-bold text-slate-800 font-heading mb-4">
                  Apply for {activeJobModal.title}
                </h4>

                {applySuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center"
                  >
                    <CheckCircle2
                      size={40}
                      className="text-emerald-600 mx-auto mb-2"
                    />
                    <h5 className="text-lg font-bold text-emerald-900 mb-1">
                      Application Submitted Successfully!
                    </h5>
                    <p className="text-sm text-emerald-700">
                      Thank you for applying. Our talent team will review your application within 48 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleApplySubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-800/10 text-sm text-slate-800 focus:outline-none focus:border-blue-600"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-800/10 text-sm text-slate-800 focus:outline-none focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-800/10 text-sm text-slate-800 focus:outline-none focus:border-blue-600"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                          Portfolio / LinkedIn / GitHub
                        </label>
                        <input
                          type="url"
                          placeholder="https://github.com/johndoe"
                          value={formData.portfolio}
                          onChange={(e) =>
                            setFormData({ ...formData, portfolio: e.target.value })
                          }
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-800/10 text-sm text-slate-800 focus:outline-none focus:border-blue-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                        Cover Note / Why Techomax?
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us briefly about your experience with this tech stack..."
                        value={formData.coverNote}
                        onChange={(e) =>
                          setFormData({ ...formData, coverNote: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-800/10 text-sm text-slate-800 focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    {applyError && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                        {applyError}
                      </div>
                    )}

                    <div className="flex items-center justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveJobModal(null)}
                        className="px-5 py-2.5 rounded-xl text-sm font-semibold text-[#64748B] hover:text-slate-800 hover:bg-slate-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={applySubmitting}
                        className="btn-primary-luxury px-7 py-2.5 text-sm disabled:opacity-60"
                      >
                        <span>{applySubmitting ? 'Submitting...' : 'Submit Application'}</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </form>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
