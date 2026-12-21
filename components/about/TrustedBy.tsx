"use client";
import React from "react";
import { motion } from "motion/react";

interface ClientLogoItem {
  id: string;
  name: string;
  src: string;
  boxClass: string;
}

const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: "shree-shakti",
    name: "Shree Shakti",
    src: "/images/client-logos-clean/shree-shakti.png",
    boxClass: "w-48 sm:w-56 h-14 sm:h-16",
  },
  {
    id: "n24",
    name: "N24",
    src: "/images/client-logos-clean/n24.png",
    boxClass: "w-24 sm:w-28 h-16 sm:h-20",
  },
  {
    id: "krishna-international",
    name: "Krishna International",
    src: "/images/client-logos-clean/krishna-international.png",
    boxClass: "w-36 sm:w-40 h-16 sm:h-20",
  },
  {
    id: "kamdhenu-industries",
    name: "Kamdhenu Industries",
    src: "/images/client-logos-clean/kamdhenu-industries.png",
    boxClass: "w-40 sm:w-44 h-16 sm:h-20",
  },
  {
    id: "vertis",
    name: "Vertis",
    src: "/images/client-logos-clean/vertis.png",
    boxClass: "w-40 sm:w-44 h-16 sm:h-20",
  },
  {
    id: "jj-perfume",
    name: "JJ Perfume",
    src: "/images/client-logos-clean/client-1.png",
    boxClass: "w-48 sm:w-56 h-14 sm:h-16",
  },
  {
    id: "sif-epx-group",
    name: "Sif EPX Group",
    src: "/images/client-logos-clean/client-2.png",
    boxClass: "w-44 sm:w-52 h-14 sm:h-16",
  },
  {
    id: "shayona-glass",
    name: "Shayona Glass Decor",
    src: "/images/client-logos-clean/client-3.png",
    boxClass: "w-40 sm:w-48 h-16 sm:h-20",
  },
  {
    id: "aspino",
    name: "Aspino Speciality Chemicals",
    src: "/images/client-logos-clean/client-4.png",
    boxClass: "w-24 sm:w-28 h-16 sm:h-20",
  },
  {
    id: "aaimark-holiday",
    name: "Aaimark Holiday",
    src: "/images/client-logos-clean/client-5.png",
    boxClass: "w-36 sm:w-40 h-16 sm:h-20",
  },
  {
    id: "lensplus",
    name: "Lensplus",
    src: "/images/client-logos-clean/client-6.png",
    boxClass: "w-36 sm:w-44 h-14 sm:h-16",
  },
  {
    id: "sr-group",
    name: "SR",
    src: "/images/client-logos-clean/client-7.png",
    boxClass: "w-24 sm:w-28 h-16 sm:h-20",
  },
];

// Duplicate twice for a seamless -50% infinite marquee loop
const MARQUEE_ITEMS = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

export default function TrustedBy() {
  return (
    <section className="section-spacing-sm bg-white relative overflow-hidden border-t border-b border-slate-100 font-sans">
      {/* Header */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12 mb-10 sm:mb-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-subtitle justify-center"
        >
          Trusted By Leading Brands
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="section-title"
        >
          Our <span className="text-blue-gradient">Awesome Clients</span>
        </motion.h2>
      </div>

      {/* Background-free Equal-Weight Marquee */}
      <div className="relative w-full flex overflow-hidden py-4 group">
        <div className="absolute top-0 left-0 w-24 sm:w-40 h-full bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-24 sm:w-40 h-full bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 36,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex w-max items-center gap-12 sm:gap-16 pr-12 sm:pr-16"
        >
          {MARQUEE_ITEMS.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className={`${item.boxClass} flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-105`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
