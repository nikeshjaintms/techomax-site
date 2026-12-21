"use client";
import React from 'react';
import { motion } from 'motion/react';
import { Layout } from 'lucide-react';
import {
  HtmlIcon,
  CssIcon,
  JavaScriptIcon,
  VuejsIcon,
  ReactIcon,
  AngularIcon
} from '../icons/TechIcons';
import TechInteractiveFlipCard from './TechInteractiveFlipCard';
import TechCardGridSlider from './TechCardGridSlider';

export default function TechFrontendSection() {
  const frontendTechs = [
    {
      name: 'HTML 5',
      category: 'Semantic Web Architecture',
      icon: HtmlIcon,
      badge: 'SEO Core Engine',
      seoContent:
        'Using sophisticated HTML5 development methodologies, we craft semantics-first, highly accessible web applications that score 100% on Core Web Vitals and organic search indexing.',
      strengths: ['100% Core Web Vitals & Organic Search Indexing', 'Full WAI-ARIA & Enterprise Web Accessibility', 'Web Storage, WebSockets & Offline APIs'],
      suitability: 'Essential foundation for every enterprise web platform.'
    },
    {
      name: 'CSS 3',
      category: 'Advanced Styling & Animation',
      icon: CssIcon,
      badge: 'Hardware Accelerated',
      seoContent:
        'With custom CSS3 design systems, CSS Modules, and Tailwind architecture, we construct ultra-fluid, hardware-accelerated user interfaces with responsive viewports and dark mode.',
      strengths: ['Hardware-Accelerated Fluid CSS Keyframe Animations', 'CSS Grid & Flexbox Responsive Viewport Systems', 'CSS Modules & Encapsulated Design Systems'],
      suitability: 'Powers modern SaaS interfaces, dashboards, and portals.'
    },
    {
      name: 'Javascript',
      category: 'Client/Server Core Runtime',
      icon: JavaScriptIcon,
      badge: 'ESNext Standard',
      seoContent:
        'Our JavaScript development engineers build reactive, highly responsive client-side engines and asynchronous microservices with zero-latency data synchronization and ESNext standards.',
      strengths: ['ESNext Modern Asynchronous Event-Driven Code', 'High-Performance DOM Manipulation & Reconcilers', 'Seamless WebAssembly & Web Worker Integration'],
      suitability: 'The universal scripting standard for interactive web apps.'
    },
    {
      name: 'Vue.js',
      category: 'Progressive JavaScript Ecosystem',
      icon: VuejsIcon,
      badge: 'Composition API',
      seoContent:
        'We engineer lightweight, ultra-fast Vue.js 3 applications powered by the Composition API, Vite build systems, and Pinia state management for lightning-speed UI rendering.',
      strengths: ['Vue 3 Composition API & Reactive Ref Architecture', 'Pinia Modular State & Vite Ultra-Fast Bundling', 'Small Footprint with Maximum Runtime Efficiency'],
      suitability: 'Ideal for rapid SaaS development and modular SPAs.'
    },
    {
      name: 'React.js',
      category: 'Component-Driven UI Framework',
      icon: ReactIcon,
      badge: 'Enterprise Choice',
      seoContent:
        'As experts in React ecosystem, we architect scalable, component-driven web applications leveraging React Server Components, customized hooks, and Redux/Zustand state.',
      strengths: ['Component-Driven Architecture & Reusability', 'Optimized Fiber Reconciler & Virtual DOM', 'Massive Enterprise Ecosystem & Support'],
      suitability: 'Standard for enterprise-scale interactive web products.'
    },
    {
      name: 'Angular',
      category: 'Enterprise TypeScript MVC',
      icon: AngularIcon,
      badge: 'Military Grade MVC',
      seoContent:
        'Using Google Angular framework, we construct enterprise-scale MVC architectures with strict TypeScript typing, dependency injection, and RxJS reactive streams.',
      strengths: ['Strict TypeScript Typing & Dependency Injection', 'Built-in Enterprise MVC & RxJS Streams', 'Automated AOT Compilation & Optimization'],
      suitability: 'Built for complex, large-scale corporate web platforms.'
    }
  ];

  return (
    <section id="frontend-technologies" className="scroll-mt-28 section-spacing px-6 lg:px-12 bg-slate-50 relative overflow-hidden border-b border-[rgba(47,107,255,0.08)]">
      {/* Background Accent Mesh */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-gradient-to-l from-[#3CCBFF]/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4"
            >
              <Layout size={14} />
              <span>FRONTEND ARCHITECTURES</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
            >
              Frontend Engineering <span className="bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] bg-clip-text text-transparent">& UX</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-500 max-w-lg font-normal"
          >
            We deploy modern, highly reactive frontend frameworks that ensure sub-second First Contentful Paint, SEO dominance, and fluid UX.
          </motion.p>
        </div>

        {/* Frontend Technologies Slider (Single row of 3 cards per view) */}
        <TechCardGridSlider>
          {frontendTechs.map((tech) => (
            <div key={tech.name} className="flex w-full h-full">
              <TechInteractiveFlipCard
                name={tech.name}
                category={tech.category}
                icon={tech.icon}
                badge={tech.badge}
                seoContent={tech.seoContent}
                strengths={tech.strengths}
                suitability={tech.suitability}
              />
            </div>
          ))}
        </TechCardGridSlider>
      </div>
    </section>
  );
}
