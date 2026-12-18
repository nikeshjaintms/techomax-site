"use client";
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

const allImages = [
  "/images/image (26).png",
  "/images/IMG_1913.JPG",
  "/images/IMG_1921.JPG",
  "/images/IMG_2056.JPG",
  "/images/IMG20260606104957.jpg",
  "/images/Media (34).jpg",
  "/images/Media (35).jpg",
  "/images/Media (36).jpg",
  "/images/Media (37).jpg",
  "/images/WhatsApp Image 2024-08-15 at 13.08.19_915db313.jpg",
  "/images/WhatsApp Image 2024-08-15 at 13.08.21_1b01701d.jpg",
  "/images/WhatsApp Image 2024-08-15 at 13.08.21_60f6da4f (1).jpg",
  "/images/WhatsApp Image 2024-08-15 at 13.08.21_60f6da4f.jpg",
  "/images/WhatsApp Image 2024-08-15 at 13.08.21_ed2c9f52.jpg",
  "/images/WhatsApp Image 2024-08-15 at 13.08.22_f58b92dd.jpg",
  "/Techomax - Diwali celebration 2026.png",
  "/shared image (1).jpg",
  "/r7.png",
  "/r6.png",
  "/r5.png",
  "/r4.png",
  "/r3.png",
  "/r2.png",
  "/r1.png",
  "/Image (18).jpg",
  "/Image (17).jpg",
  "/Image (16).jpg",
  "/Image (15).jpg",
  "/Image (14).jpg",
  "/Image (13).jpg",
  "/images/Image (19).jpg",
  "/images/Image (20).jpg",
  "/images/Image (21).jpg",
  "/images/shared image (2).jpg",
  "/images/shared image (3).jpg",
  "/images/shared image (4).jpg",
  "/images/shared image (5).jpg",
  "/images/shared image (6).jpg"
];

// Split evenly across 5 columns
const col1 = allImages.filter((_, idx) => idx % 5 === 0);
const col2 = allImages.filter((_, idx) => idx % 5 === 1);
const col3 = allImages.filter((_, idx) => idx % 5 === 2);
const col4 = allImages.filter((_, idx) => idx % 5 === 3);
const col5 = allImages.filter((_, idx) => idx % 5 === 4);

const RenderVerticalColumn = ({ images, reverse, speed }: { images: string[], reverse: boolean, speed: number }) => {
  const shouldReduceMotion = useReducedMotion();
  const dupImages = shouldReduceMotion ? images : [...images, ...images];
  return (
    <div className="flex flex-col w-[140px] sm:w-[220px] lg:w-[280px] shrink-0 overflow-visible">
      <motion.div
        className="flex flex-col gap-4 w-full"
        animate={shouldReduceMotion ? undefined : { y: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{
          ease: "linear",
          duration: speed,
          repeat: Infinity,
        }}
        style={{ willChange: shouldReduceMotion ? "auto" : "transform" }}
      >
        {dupImages.map((src, idx) => (
          <div key={idx} className="w-full rounded-2xl overflow-hidden shadow-sm bg-slate-100 group relative">
            <img 
              src={encodeURI(src)} 
              alt="Life at Techomax"
              className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            {/* Subtle glow on hover */}
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300 pointer-events-none" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default function LifeAtTechomax() {
  return (
    <section className="py-20 lg:py-32 bg-slate-50 font-sans overflow-hidden">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12 text-center mb-16">
        
        {/* Badge */}
        <div className="section-subtitle justify-center mb-6">
          Behind The Scenes
        </div>

        {/* Title & Description matching About Us page */}
        <h2 className="section-title mb-6">
          Core Life At Techomax
        </h2>
        <p className="text-slate-500 max-w-3xl mx-auto text-lg leading-relaxed font-medium">
          We wish to keep our team young, energetic and creative. We share what's on our minds and ideas to bring out a change. We 'flip the game' together and making Techomax an enjoyable workplace.
        </p>
      </div>

      {/* Premium Vertical Alternating Masonry */}
      <div className="relative w-full h-[600px] md:h-[800px] bg-slate-50 overflow-hidden flex justify-center gap-4 px-4 py-8">
        
        <RenderVerticalColumn images={col1} reverse={false} speed={55} />
        <RenderVerticalColumn images={col2} reverse={true} speed={65} />
        <RenderVerticalColumn images={col3} reverse={false} speed={45} />
        <RenderVerticalColumn images={col4} reverse={true} speed={70} />
        <RenderVerticalColumn images={col5} reverse={false} speed={50} />

      </div>
    </section>
  );
}
