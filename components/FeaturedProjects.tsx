"use client";
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    id: '01',
    category: 'Web Application',
    title: 'HK Fire Safety',
    description: 'A comprehensive digital platform for fire safety equipment and consulting services, featuring a robust product catalog and seamless quote request system.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1600',
    color: '#2563EB',
    tags: ['UI/UX Design', 'Next.js', 'Web Dev']
  },
  {
    id: '02',
    category: 'E-Commerce Platform',
    title: 'Asrar Perfume',
    description: 'An elegant, high-performance e-commerce experience for luxury fragrances. Built with a seamless checkout flow and captivating 3D product visuals.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600',
    color: '#FF9933',
    tags: ['E-Commerce', 'Shopify', 'Branding']
  },
  {
    id: '03',
    category: 'SaaS Solution',
    title: 'FinTech Dashboard',
    description: 'A data-heavy financial analytics dashboard providing real-time insights, secure transactions, and intuitive data visualization for enterprise clients.',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1600',
    color: '#0ea5e9',
    tags: ['Enterprise', 'React', 'Node.js']
  },
];

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: '100px' });
  const shouldReduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || !isInView || shouldReduceMotion) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, isInView, shouldReduceMotion]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const currentProject = projects[currentIndex];

  return (
    <section ref={sectionRef} className="bg-white section-spacing relative overflow-hidden font-sans">

      {/* Background Subtle Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -skew-x-12 translate-x-32 pointer-events-none z-0"></div>

      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-16 lg:px-20 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-subtitle"
            >
              PORTFOLIO
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="section-title"
            >
              Featured Projects
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
            <button className="btn-secondary-luxury group">
              View All Work
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Premium Slider Layout */}
        <div
          className="relative bg-white rounded-[32px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.08)] border border-gray-100 min-h-[600px] flex flex-col lg:flex-row"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >

          {/* Left Side: Content */}
          <div className="w-full lg:w-[45%] p-10 md:p-16 flex flex-col justify-between relative z-10 bg-white">

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" as const }}
                className="flex-grow"
              >
                {/* Project Number & Category */}
                <div className="flex items-center gap-6 mb-8">
                  <span className="text-5xl font-black text-gray-200 font-heading">
                    {currentProject.id}
                  </span>
                  <span className="text-[14px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 px-4 py-1.5 rounded-full">
                    {currentProject.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-4xl md:text-[44px] font-bold text-slate-800 mb-6 leading-[1.1] font-heading">
                  {currentProject.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-[17px] leading-relaxed mb-10 max-w-md">
                  {currentProject.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-3 mb-10">
                  {currentProject.tags.map((tag, idx) => (
                    <span key={idx} className="text-sm font-semibold text-blue-600 bg-blue-600/10 px-4 py-2 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Case Study Link */}
                <button
                  className="group flex items-center gap-4 text-slate-800 font-bold text-lg hover:text-blue-600 transition-colors"
                  style={{ color: currentProject.color }}
                >
                  <span className="relative">
                    View Case Study
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-current group-hover:w-full transition-all duration-300"></span>
                  </span>
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation (Bottom Left) */}
            <div className="flex items-center gap-8 mt-16 pt-8 border-t border-gray-100">
              <div className="flex gap-3">
                <button
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Progress Dots */}
              <div className="flex items-center gap-2">
                {projects.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsAutoPlaying(false);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentIndex ? 'w-10 bg-blue-600' : 'w-2 bg-gray-300 hover:bg-gray-400'
                      }`}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* Right Side: Image with Parallax & Masking Effect */}
          <div className="w-full lg:w-[55%] relative min-h-[400px] overflow-hidden bg-gray-100">
            <AnimatePresence>
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, zIndex: -1 }}
                transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                className="absolute inset-0 w-full h-full origin-center"
              >
                <Image
                  src={currentProject.image}
                  alt={currentProject.title}
                  fill
                  sizes="(max-width: 1023px) 100vw, 55vw"
                  className="object-cover object-center"
                />

                {/* Subtle Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-l from-black/10 to-transparent"></div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
