"use client";
import React from 'react';
import { motion } from 'motion/react';
import { Server } from 'lucide-react';
import {
  LaravelIcon,
  CodeIgniterIcon,
  NodejsIcon,
  JavaIcon,
  DotNetIcon,
  PythonIcon
} from '../icons/TechIcons';
import TechInteractiveFlipCard from './TechInteractiveFlipCard';
import TechCardGridSlider from './TechCardGridSlider';

export default function TechBackendSection() {
  const backendTechs = [
    {
      name: 'Laravel',
      category: 'Enterprise PHP Framework',
      icon: LaravelIcon,
      badge: 'eCommerce & API',
      seoContent:
        'We use agile methodology to provide a smooth checkout and high speed e-commerce experience to all visitors. We guarantee complete safety as well as easy data sharing with zero data-migration risk.',
      highlights: [
        'Zero Data-Migration Risk & Eloquent ORM Security',
        'Automated MVC routing, caching, and task scheduling',
        'Enterprise eCommerce & API backend scalability'
      ],
      architecture: 'Zero Data-Migration Risk & Eloquent Security'
    },
    {
      name: 'Codeigniter',
      category: 'Lightweight PHP MVC',
      icon: CodeIgniterIcon,
      badge: 'High Performance',
      seoContent:
        'Our custom CodeIgniter application development services offer lightweight, rapid-execution web portals with zero configuration overhead and small memory footprints.',
      highlights: [
        'Small footprint with high-velocity execution',
        'Built-in security defenses against CSRF, XSS & SQLi',
        'Custom modular MVC architectures for portals'
      ],
      architecture: 'Small Footprint & Minimal Configuration Overhead'
    },
    {
      name: 'Node Js',
      category: 'Asynchronous Event Runtime',
      icon: NodejsIcon,
      badge: 'High Concurrency',
      seoContent:
        'Techomax is a major provider of Node.js development services due to its consistency in offering creative, sturdy, secure, and scalable web and mobile app solutions. Hire our Node.js experts to create load-bearing systems.',
      highlights: [
        'Non-blocking event-driven I/O for real-time concurrency',
        'Unified full-stack JavaScript / TypeScript architecture',
        'Microservices and high-throughput REST/GraphQL APIs'
      ],
      architecture: 'Non-Blocking I/O & Real-Time Event Engine'
    },
    {
      name: 'Java',
      category: 'Enterprise Spring Ecosystem',
      icon: JavaIcon,
      badge: 'Mission Critical',
      seoContent:
        'We design mission-critical enterprise Java and Spring Boot backend architectures that offer multi-threading, JVM memory optimization, and strict banking-grade security.',
      highlights: [
        'Enterprise Spring Boot microservices & JVM optimization',
        'Strict multi-threaded banking-grade security',
        'High-volume transaction processing & fault tolerance'
      ],
      architecture: 'JVM Multi-Threading & Enterprise Security'
    },
    {
      name: 'Python',
      category: 'AI & Backend Data Engine',
      icon: PythonIcon,
      badge: 'AI Ready',
      seoContent:
        'Using Django and FastAPI, our Python development services deliver high-throughput REST APIs, AI/ML model integration pipelines, and data-driven backend architectures.',
      highlights: [
        'FastAPI & Django async high-throughput REST APIs',
        'Direct integration with PyTorch, TensorFlow & Pandas',
        'Secure data pipelines & rapid enterprise prototyping'
      ],
      architecture: 'AI Model Integration & Asynchronous APIs'
    },
    {
      name: '.NET Core',
      category: 'Microsoft Enterprise Backend',
      icon: DotNetIcon,
      badge: 'Cloud Native',
      seoContent:
        'We build high-performance, cross-platform .NET Core microservices and cloud-native backend systems with seamless Azure integration and enterprise Active Directory security.',
      highlights: [
        'High-performance cross-platform C# / .NET runtime',
        'Native Microsoft Azure & Active Directory integration',
        'Enterprise microservices & Entity Framework ORM'
      ],
      architecture: 'Cross-Platform C# Runtime & Azure Cloud Native'
    }
  ];

  return (
    <section id="backend-technologies" className="scroll-mt-28 section-spacing px-6 lg:px-12 bg-white relative overflow-hidden border-b border-[rgba(47,107,255,0.08)]">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-[#2F6BFF]/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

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
              <Server size={14} />
              <span>BACKEND ARCHITECTURES</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
            >
              Server-Side <span className="bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] bg-clip-text text-transparent">& API Engineering</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-500 max-w-lg font-normal"
          >
            We build secure, high-concurrency server architectures designed to handle millions of transactions with sub-second response times.
          </motion.p>
        </div>

        {/* Backend Technologies Slider (Single row of 3 cards per view) */}
        <TechCardGridSlider>
          {backendTechs.map((tech) => (
            <div key={tech.name} className="flex w-full h-full">
              <TechInteractiveFlipCard
                name={tech.name}
                category={tech.category}
                icon={tech.icon}
                badge={tech.badge}
                seoContent={tech.seoContent}
                highlights={tech.highlights}
                architecture={tech.architecture}
              />
            </div>
          ))}
        </TechCardGridSlider>
      </div>
    </section>
  );
}
