"use client";
import React, { useState, useEffect } from 'react';
import Image from "next/image";
import { motion, AnimatePresence } from 'motion/react';
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

export default function CareerTestimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Neelam Verma',
      role: 'Senior Backend Developer (PHP CodeIgniter)',
      quote:
        'Moving to Techomax was the single best decision for my engineering career. The autonomy we are given to architect enterprise APIs and the generous learning budget for certifications have accelerated my technical growth immensely.',
      avatarUrl:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      tenure: '4+ Years at Techomax',
      rating: 5,
    },
    {
      id: 2,
      name: 'Arjun Desai',
      role: 'Full Stack Lead (Laravel + Vue.js)',
      quote:
        'What sets Techomax apart is the collaborative culture. There are no silos here—designers, full-stack developers, and principal architects collaborate transparently to solve complex problems for global enterprise customers.',
      avatarUrl:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
      tenure: '3 Years at Techomax',
      rating: 5,
    },
    {
      id: 3,
      name: 'Ritu Sharma',
      role: 'Python & Cloud Engineer',
      quote:
        'Working on AWS cloud microservices and AI pipelines here has given me direct exposure to international enterprise architectures that few other tech firms can match. The leadership genuinely trusts you with big responsibilities.',
      avatarUrl:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      tenure: '5 Years at Techomax',
      rating: 5,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-scroll animation every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 6500);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = testimonials[currentIndex];

  return (
    <section className="section-spacing bg-white font-sans relative overflow-hidden">
      {/* Subtle Blueprint Grid pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="section-subtitle justify-center">
            EMPLOYEE VOICES
          </div>
          <h2 className="section-title mb-5">
            What Our Engineers Say About <span className="text-blue-gradient">Techomax</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Hear directly from the engineers, architects, and designers who build world-class products and shape our culture every day.
          </p>
        </div>

        {/* Modern Glass Testimonial Slider */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45 }}
              className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-blue-600/25 shadow-[0_25px_60px_rgba(18,59,143,0.12)] bg-white/95"
            >
              {/* Top subtle blue accent gradient line */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-gradient" />

              {/* Quote icon background watermark */}
              <div className="absolute top-6 right-8 text-blue-600/10 pointer-events-none">
                <Quote size={80} />
              </div>

              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                
                {/* Employee Avatar + Rating */}
                <div className="flex flex-col items-center text-center shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-[#2F6BFF] via-[#3CCBFF] to-slate-800 shadow-md mb-4">
                    <Image
                      src={activeTestimonial.avatarUrl}
                      alt={activeTestimonial.name}
                      width={112}
                      height={112}
                      sizes="112px"
                      className="w-full h-full object-cover rounded-full bg-slate-800"
                    />
                  </div>

                  {/* 5 Stars Rating */}
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(activeTestimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="text-amber-400 fill-amber-400"
                      />
                    ))}
                  </div>

                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-blue-600 border border-blue-600/20">
                    {activeTestimonial.tenure}
                  </span>
                </div>

                {/* Quote Text + Role */}
                <div className="flex-1 text-center md:text-left">
                  <p className="text-base sm:text-lg lg:text-xl text-slate-800 leading-relaxed italic mb-6 font-medium">
                    "{activeTestimonial.quote}"
                  </p>

                  <div className="pt-4 border-t border-slate-800/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-slate-800 font-heading">
                        {activeTestimonial.name}
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-blue-600">
                        {activeTestimonial.role}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                      <CheckCircle2 size={15} className="text-emerald-500" />
                      <span>Verified Techomax Employee</span>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls (Prev / Next & Dots) */}
          <div className="flex items-center justify-between mt-8 px-4">
            
            {/* Dots indicator */}
            <div className="flex items-center gap-2">
              {testimonials.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx
                      ? 'w-8 bg-blue-gradient'
                      : 'w-2.5 bg-slate-800/20 hover:bg-blue-600/50'
                  }`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-11 h-11 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-800 hover:text-blue-600 border border-slate-800/10 flex items-center justify-center transition-all shadow-sm"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={handleNext}
                className="w-11 h-11 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-800 hover:text-blue-600 border border-slate-800/10 flex items-center justify-center transition-all shadow-sm"
                aria-label="Next Testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
