"use client";
import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import WaveLinesBackground from '@/components/common/WaveLinesBackground';

// Dynamically import Lottie to avoid SSR issues
const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

export default function ContactTestimonialSection() {
  const [lottieData, setLottieData] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          service: formData.subject.trim() || 'Quick Inquiry',
          message: formData.message.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to send message.');
      }
      setStatus('success');
      setFeedback(data.message || 'Thank you! Our team will reach out shortly.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: unknown) {
      setStatus('error');
      setFeedback(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  useEffect(() => {
    fetch('https://lottie.host/8f216501-83f8-421e-b961-e502e28d2e09/LBlqt8HfUV.json')
      .then((res) => res.json())
      .then((data) => setLottieData(data))
      .catch((err) => console.error("Error loading Lottie animation:", err));
  }, []);

  return (
    <section className="section-spacing px-4 sm:px-6 md:px-16 lg:px-20 relative bg-white overflow-hidden font-sans border-t border-blue-600/10">
      {/* Concentric Wave Vector Background on Left Side */}
      <WaveLinesBackground strokeColor="#2563EB" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="max-w-[860px] mx-auto relative z-10"
      >
        {/* Contact Form Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-slate-50/95 backdrop-blur-sm rounded-[24px] shadow-[0_14px_45px_rgba(15,23,42,0.06)] border border-slate-200/70 p-6 sm:p-10 md:p-12 flex flex-col justify-between"
        >
          <div>
            <h2 className="subsection-title mb-8 sm:mb-10">
              Ready To Discuss <br />
              <span className="text-blue-gradient">Your Project</span> With Us?
            </h2>
            <div className="space-y-6 sm:space-y-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Full Name *"
                    aria-label="Full Name"
                    className="w-full border-b border-gray-200 bg-transparent py-2.5 focus:border-blue-600 outline-none text-sm sm:text-[15px] text-slate-800 placeholder:text-gray-400 transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    placeholder="Email *"
                    aria-label="Email"
                    className="w-full border-b border-gray-200 bg-transparent py-2.5 focus:border-blue-600 outline-none text-sm sm:text-[15px] text-slate-800 placeholder:text-gray-400 transition-colors"
                  />
                </div>
              </div>
              <div>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
                  placeholder="Subject *"
                  aria-label="Subject"
                  className="w-full border-b border-gray-200 bg-transparent py-2.5 focus:border-blue-600 outline-none text-sm sm:text-[15px] text-slate-800 placeholder:text-gray-400 transition-colors"
                />
              </div>
              <div className="relative">
                <input
                  type="text"
                  name="message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  placeholder="About Project *"
                  aria-label="About Project"
                  className="w-full border-b border-gray-200 bg-transparent py-2.5 focus:border-blue-600 outline-none text-sm sm:text-[15px] text-slate-800 placeholder:text-gray-400 transition-colors"
                />
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-row items-end justify-between mt-6 sm:mt-8 relative gap-3 sm:gap-6">
            <div className="w-24 h-24 sm:w-48 sm:h-48 -ml-3 -mb-3 sm:-ml-8 sm:-mb-6 md:-ml-10 md:-mb-8 relative z-10 shrink-0 overflow-hidden">
              {lottieData && (
                <Lottie
                  animationData={lottieData}
                  loop={true}
                  autoplay={true}
                  className="w-full h-full object-contain scale-125 sm:scale-110 origin-bottom"
                />
              )}
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-primary-luxury group z-20 mb-1 sm:mb-2 !px-4 !py-2.5 !text-xs sm:!px-8 sm:!py-3.5 sm:!text-base shrink-0 disabled:opacity-60"
            >
              <span>{status === 'loading' ? 'SENDING...' : 'SEND A MESSAGE'}</span>
              <Send size={15} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
