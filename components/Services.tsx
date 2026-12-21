"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BrainCircuit,
  CloudCog,
  Code2,
  Megaphone,
  Palette,
  PanelsTopLeft,
  ShoppingCart,
  Smartphone,
} from "lucide-react";
import SectionTitle from "@/components/common/SectionTitle";

const services = [
  {
    id: 0,
    title: "CRM & ERP Systems",
    shortTitle: "CRM & ERP",
    category: "ENTERPRISE",
    description: "Connected, scalable systems that streamline operations and turn data into smarter decisions.",
    image: "/crm-erp-hologram.jpg",
    link: "/services/digital-transformation",
    icon: PanelsTopLeft,
  },
  {
    id: 1,
    title: "Web & Web App Development",
    shortTitle: "Web & Web App",
    category: "DEVELOPMENT",
    description: "Fast, secure digital experiences built for performance and seamless growth.",
    image: "/web-app-hologram.jpg",
    link: "/services/website-development",
    icon: Code2,
  },
  {
    id: 2,
    title: "Mobile App Development",
    shortTitle: "Mobile App",
    category: "DEVELOPMENT",
    description: "Intuitive mobile products that deliver reliable experiences across devices.",
    image: "/mobile-app-hologram-new.jpg",
    link: "/services/mobile-app-development",
    icon: Smartphone,
  },
  {
    id: 3,
    title: "UI/UX & Product Design",
    shortTitle: "UI/UX Design",
    category: "DESIGN",
    description: "Research-led interfaces that make complex products simple and engaging.",
    image: "/ui-ux-hologram.jpg",
    link: "/services/product-design",
    icon: Palette,
  },
  {
    id: 4,
    title: "eCommerce Development",
    shortTitle: "eCommerce",
    category: "COMMERCE",
    description: "Conversion-focused stores designed for smooth shopping and easy scale.",
    image: "/ecommerce-hologram.jpg",
    link: "/services/website-development",
    icon: ShoppingCart,
  },
  {
    id: 5,
    title: "AI & ML Development",
    shortTitle: "AI & ML",
    category: "INTELLIGENCE",
    description: "Practical AI solutions that automate work and uncover valuable predictions.",
    image: "/ai-ml-hologram.jpg",
    link: "/ai-services",
    icon: BrainCircuit,
  },
  {
    id: 6,
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    category: "GROWTH",
    description: "Integrated campaigns that build visibility, engagement and measurable demand.",
    image: "/digital-marketing-hologram.jpg",
    link: "/technology#marketing-technologies",
    icon: Megaphone,
  },
  {
    id: 7,
    title: "Cloud Technologies",
    shortTitle: "Cloud & DevOps",
    category: "INFRASTRUCTURE",
    description: "Resilient cloud platforms and delivery pipelines built for reliable operations.",
    image: "/cloud-hologram.jpg",
    link: "/technology#cloud-infrastructure",
    icon: CloudCog,
  },
];

export default function Services() {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [isAccordionPaused, setIsAccordionPaused] = useState(false);

  useEffect(() => {
    if (isAccordionPaused) return;

    const interval = window.setInterval(() => {
      setExpandedIndex((current) => (current + 1) % services.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [isAccordionPaused]);


  return (
    <section className="section-spacing relative overflow-hidden bg-white">
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <SectionTitle
          subtitle="What We Do"
          title={
            <>
              Transforming Ideas Into <br className="hidden sm:block" />
              <span className="text-blue-gradient">Digital Realities</span>
            </>
          }
          description="We provide end-to-end technology services designed to accelerate your growth and establish your dominance in the digital space."
          align="center"
        />

        <div
          className="hidden h-[460px] gap-3 lg:flex"
          onMouseLeave={() => setIsAccordionPaused(false)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsAccordionPaused(false);
            }
          }}
        >
          {services.map((service, idx) => {
            const Icon = service.icon;
            const expanded = expandedIndex === idx;

            return (
              <motion.div
                key={service.id}
                initial={false}
                onMouseEnter={() => {
                  setIsAccordionPaused(true);
                  setExpandedIndex(idx);
                }}
                onFocus={() => {
                  setIsAccordionPaused(true);
                  setExpandedIndex(idx);
                }}
                animate={{ flex: expanded ? 4.2 : 1 }}
                transition={{ type: "spring", stiffness: 180, damping: 24 }}
                className="relative min-w-0 overflow-hidden rounded-[28px] border border-slate-200/80 bg-slate-50"
              >
                <Link
                  href={service.link}
                  className="absolute inset-0 block overflow-hidden"
                  aria-label={service.title}
                >
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(max-width: 1400px) 50vw, 600px"
                    className={`object-cover transition-all duration-700 ${expanded ? "scale-100" : "scale-110 grayscale-[15%]"}`}
                  />
                  <div className={`absolute inset-0 transition-colors duration-500 ${expanded ? "bg-gradient-to-t from-[#050914]/95 via-[#07101f]/75 to-[#07101f]/25" : "bg-[#07101f]/72"}`} />

                  {expanded ? (
                    <motion.div
                      key={`open-${service.id}`}
                      initial={{ opacity: 0, x: 28, scale: 0.985 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 flex flex-col justify-end p-8 text-white"
                    >
                      <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-blue-400/10 blur-3xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0.15, 0.35, 0.15] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <div
                        className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-md"
                        style={{ textShadow: "0 2px 12px rgba(0,0,0,.9)" }}
                      >
                        <Icon size={23} />
                      </div>
                      <p
                        className="mb-3 text-[11px] font-bold uppercase tracking-[0.28em] text-blue-200"
                        style={{ textShadow: "0 2px 10px rgba(0,0,0,.95)" }}
                      >
                        {service.category}
                      </p>
                      <h3
                        className="max-w-[440px] text-[32px] font-bold leading-[1.08] text-white"
                        style={{ textShadow: "0 3px 16px rgba(0,0,0,1)" }}
                      >
                        {service.title}
                      </h3>
                      <p
                        className="mt-4 max-w-[430px] text-[15px] leading-6 text-white"
                        style={{ textShadow: "0 2px 12px rgba(0,0,0,1)" }}
                      >
                        {service.description}
                      </p>
                      <div className="mt-7 flex items-center gap-3 text-sm font-bold">
                        <span className="border-b border-white/40 pb-1">Explore Service</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#123B8F]">
                          <ArrowRight size={16} />
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center px-3 py-6 text-center text-white">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 backdrop-blur-md">
                        <Icon size={20} />
                      </div>
                      <p className="mt-7 text-[13px] font-bold leading-[1.18] tracking-normal">
                        {service.shortTitle}
                      </p>
                      <span className="mt-auto flex h-8 w-8 items-center justify-center rounded-full border border-white/50 text-lg">+</span>
                    </div>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 lg:hidden">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.id}
                whileTap={{ scale: 0.98 }}
                className="group relative h-[190px] overflow-hidden rounded-[20px] border border-slate-200 bg-[#07111f] shadow-[0_10px_28px_rgba(15,23,42,.12)]"
              >
                <Link href={service.link} className="absolute inset-0 block" aria-label={service.title}>
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#07111f]/75 to-[#07111f]/25" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                    <div className="min-w-0">
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-md">
                        <Icon size={17} />
                      </div>
                      <p className="text-[12px] font-bold leading-[1.15] text-white" style={{ textShadow: "0 2px 10px #000" }}>
                        {service.shortTitle}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#123B8F]">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
