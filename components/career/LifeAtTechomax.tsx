"use client";
import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';

type GalleryImage = { src: string; width: number; height: number };

const allImages: GalleryImage[] = [
  { src: "/images/image (26).png", width: 1043, height: 686 },
  { src: "/images/IMG_1913.JPG", width: 5712, height: 4284 },
  { src: "/images/IMG_1921.JPG", width: 4032, height: 3024 },
  { src: "/images/IMG_2056.JPG", width: 5712, height: 4284 },
  { src: "/images/IMG20260606104957.jpg", width: 4096, height: 3072 },
  { src: "/images/Media (34).jpg", width: 1328, height: 1770 },
  { src: "/images/Media (35).jpg", width: 1770, height: 1328 },
  { src: "/images/Media (36).jpg", width: 1328, height: 1770 },
  { src: "/images/Media (37).jpg", width: 1770, height: 1328 },
  { src: "/images/WhatsApp Image 2024-08-15 at 13.08.19_915db313.jpg", width: 4032, height: 3024 },
  { src: "/images/WhatsApp Image 2024-08-15 at 13.08.21_1b01701d.jpg", width: 4032, height: 3024 },
  { src: "/images/WhatsApp Image 2024-08-15 at 13.08.21_60f6da4f (1).jpg", width: 4032, height: 3024 },
  { src: "/images/WhatsApp Image 2024-08-15 at 13.08.21_60f6da4f.jpg", width: 4032, height: 3024 },
  { src: "/images/WhatsApp Image 2024-08-15 at 13.08.21_ed2c9f52.jpg", width: 4032, height: 3024 },
  { src: "/images/WhatsApp Image 2024-08-15 at 13.08.22_f58b92dd.jpg", width: 4032, height: 3024 },
  { src: "/Techomax - Diwali celebration 2026.png", width: 301, height: 308 },
  { src: "/shared image (1).jpg", width: 960, height: 1280 },
  { src: "/r7.png", width: 500, height: 329 },
  { src: "/r6.png", width: 525, height: 308 },
  { src: "/r5.png", width: 301, height: 353 },
  { src: "/r4.png", width: 438, height: 646 },
  { src: "/r3.png", width: 863, height: 482 },
  { src: "/r2.png", width: 413, height: 592 },
  { src: "/r1.png", width: 843, height: 484 },
  { src: "/Image (18).jpg", width: 1200, height: 1600 },
  { src: "/Image (17).jpg", width: 1600, height: 1200 },
  { src: "/Image (16).jpg", width: 1600, height: 1200 },
  { src: "/Image (15).jpg", width: 1600, height: 1200 },
  { src: "/Image (14).jpg", width: 1600, height: 1200 },
  { src: "/Image (13).jpg", width: 1600, height: 1200 },
  { src: "/images/Image (19).jpg", width: 4031, height: 3023 },
  { src: "/images/Image (20).jpg", width: 3023, height: 4031 },
  { src: "/images/Image (21).jpg", width: 960, height: 1280 },
  { src: "/images/shared image (2).jpg", width: 1126, height: 2000 },
  { src: "/images/shared image (3).jpg", width: 1126, height: 2000 },
  { src: "/images/shared image (4).jpg", width: 2142, height: 2856 },
  { src: "/images/shared image (5).jpg", width: 1148, height: 2040 },
  { src: "/images/shared image (6).jpg", width: 1126, height: 2000 },
];

// Split evenly across 5 columns
const col1 = allImages.filter((_, idx) => idx % 5 === 0);
const col2 = allImages.filter((_, idx) => idx % 5 === 1);
const col3 = allImages.filter((_, idx) => idx % 5 === 2);
const col4 = allImages.filter((_, idx) => idx % 5 === 3);
const col5 = allImages.filter((_, idx) => idx % 5 === 4);

const RenderVerticalColumn = ({ images, reverse, speed }: { images: GalleryImage[], reverse: boolean, speed: number }) => {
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
        {dupImages.map((image, idx) => (
          <div
            key={idx}
            className="w-full rounded-2xl overflow-hidden shadow-sm bg-slate-100 group relative"
            style={{ aspectRatio: `${image.width} / ${image.height}` }}
          >
            <Image
              src={encodeURI(image.src)}
              alt="Life at Techomax"
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 220px, 140px"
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
  const galleryRef = useRef<HTMLDivElement>(null);
  const [galleryReady, setGalleryReady] = useState(false);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGalleryReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-spacing bg-slate-50 font-sans overflow-hidden">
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
      <div ref={galleryRef} className="relative w-full h-[600px] md:h-[800px] bg-slate-50 overflow-hidden flex justify-center gap-4 px-4 py-8">
        {galleryReady && (
          <>
            <RenderVerticalColumn images={col1} reverse={false} speed={55} />
            <RenderVerticalColumn images={col2} reverse={true} speed={65} />
            <RenderVerticalColumn images={col3} reverse={false} speed={45} />
            <RenderVerticalColumn images={col4} reverse={true} speed={70} />
            <RenderVerticalColumn images={col5} reverse={false} speed={50} />
          </>
        )}

      </div>
    </section>
  );
}
