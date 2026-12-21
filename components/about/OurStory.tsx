"use client";
import Image from "next/image";
import { motion } from 'motion/react';

const milestones = [
  { year: '2012', title: 'Founded in Bharuch', desc: 'Techomax was born from a shared vision to bridge the technology gap for growing businesses across India.' },
  { year: '2015', title: 'First 100 Clients', desc: 'Reached our first 100 satisfied clients, establishing Techomax as a trusted partner in web and mobile development.' },
  { year: '2018', title: 'AI & Cloud Expansion', desc: 'Pioneered AI-powered solutions for enterprise clients, launching dedicated practices for cloud architecture and DevOps.' },
  { year: '2021', title: 'Global Reach', desc: 'Expanded operations internationally, delivering mission-critical systems across North America, Europe, and the Middle East.' },
];

export default function OurStory() {
  return (
    <section id="story-timeline" className="section-spacing px-6 md:px-16 lg:px-20 bg-white overflow-hidden">
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left: Image / Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="w-full max-w-[500px]">
              <Image
                src="/images/business_idea_illustration.png"
                alt="Business Idea Illustration"
                width={1024}
                height={1024}
                sizes="(max-width: 500px) 100vw, 500px"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>

          {/* Right: Text and Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h2 className="section-title mb-8">
              Our Story
            </h2>
            
            <div className="space-y-6 text-slate-500 text-[15px] leading-relaxed">
              <p>
                Founded in 2012, Techomax Solution set out with a clear purpose: to serve as a dependable engineering partner for ambitious businesses worldwide—building resilient digital products that elevate efficiency and customer trust.
              </p>
              <p>
                Our capabilities span full-stack web engineering, native and cross-platform mobile apps, custom ERP and CRM platforms, ecommerce, product design, AI integration, and automated QA—empowering organizations to modernize and scale confidently.
              </p>
              <p>
                Guided by product thinking and engineering rigor, our teams have delivered hundreds of successful launches globally, turning complex operational challenges into software built for long-term value.
              </p>
            </div>

            {/* Highlights Box */}
            <div className="mt-10 glass-card rounded-2xl p-6 md:p-8">
              <h3 className="text-slate-800 font-bold text-lg mb-6 font-heading">What sets us apart from others</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                {/* Item 1 */}
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 border border-[rgba(18,59,143,0.08)] flex items-center justify-center text-blue-600">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-slate-800 text-sm font-semibold leading-tight">Best in-class IT<br className="hidden sm:block" /> Services & Solutions</span>
                </div>

                {/* Item 2 */}
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-3 relative sm:before:content-[''] sm:before:absolute sm:before:-left-3 sm:before:top-2 sm:before:bottom-2 sm:before:w-px sm:before:bg-blue-600/10">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 border border-[rgba(18,59,143,0.08)] flex items-center justify-center text-blue-600">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <span className="text-slate-800 text-sm font-semibold leading-tight">Innovation and<br className="hidden sm:block" /> Learning Everyday</span>
                </div>

                {/* Item 3 */}
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-3 relative sm:before:content-[''] sm:before:absolute sm:before:-left-3 sm:before:top-2 sm:before:bottom-2 sm:before:w-px sm:before:bg-blue-600/10">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 border border-[rgba(18,59,143,0.08)] flex items-center justify-center text-blue-600">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <span className="text-slate-800 text-sm font-semibold leading-tight">Client-First<br className="hidden sm:block" /> Partnership</span>
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
