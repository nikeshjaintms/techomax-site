"use client";

import React from "react";
import InfiniteMenu, { type InfiniteMenuItem } from "@/components/ui/InfiniteMenu";

const OFFICE_GALLERY_ITEMS: InfiniteMenuItem[] = [
  {
    image: "/Techomax - Diwali celebration 2026.png",
    title: "Diwali Celebration",
    description: "Lights, gifts, and festive smiles shared across our Techomax family.",
    link: "/career",
  },
  {
    image: "/images/IMG_1913.JPG",
    title: "Team Bonding",
    description: "Warm friendships and a supportive, people-first office culture.",
    link: "/career",
  },
  {
    image: "/images/IMG_1921.JPG",
    title: "Company Trip",
    description: "Unforgettable team outing, laughter, and memories beyond the office.",
    link: "/career",
  },
  {
    image: "/images/IMG_2056.JPG",
    title: "Friendly Environment",
    description: "An open, welcoming workplace where everyone feels valued.",
    link: "/career",
  },
  {
    image: "/images/IMG20260606104957.jpg",
    title: "Together We Grow",
    description: "Supporting each other's ideas, milestones, and everyday wins.",
    link: "/career",
  },
  {
    image: "/images/Media (34).jpg",
    title: "Happy Moments",
    description: "Building great software while enjoying every moment as a team.",
    link: "/career",
    focusY: 0.65,
  },
  {
    image: "/images/Media (35).jpg",
    title: "Festival Vibes",
    description: "Traditional attire, sweets, and unforgettable office memories.",
    link: "/career",
  },
  {
    image: "/images/Media (36).jpg",
    title: "Life at Techomax",
    description: "A vibrant, collaborative studio where work feels like home.",
    link: "/career",
    focusY: 0.55,
  },
  {
    image: "/images/Media (37).jpg",
    title: "Team Unity",
    description: "Connected by trust, respect, and a shared passion for excellence.",
    link: "/career",
  },
  {
    image: "/shared image (1).jpg",
    title: "Our Techomax Family",
    description: "Celebrating every festival and achievement side by side.",
    link: "/career",
    focusY: 0.6,
  },
  {
    image: "/Image (18).jpg",
    title: "Celebration Time",
    description: "Taking time out to laugh, connect, and recharge together.",
    link: "/career",
    focusY: 0.38,
  },
  {
    image: "/Image (17).jpg",
    title: "Positive Culture",
    description: "A friendly, encouraging environment built for long-term growth.",
    link: "/career",
  },
  {
    image: "/images/Image (19).jpg",
    title: "Collaborative Spirit",
    description: "Working side by side with energy, mutual support, and shared goals.",
    link: "/career",
    focusX: 0.55,
  },
  {
    image: "/images/Image (20).jpg",
    title: "Studio Moments",
    description: "Everyday camaraderie and bright smiles across our engineering studio.",
    link: "/career",
    focusY: 0.65,
  },
  {
    image: "/images/Image (21).jpg",
    title: "Team Energy",
    description: "Passionate people creating meaningful technology in a joyful space.",
    link: "/career",
    focusY: 0.6,
  },
  {
    image: "/images/shared image (2).jpg",
    title: "Shared Milestones",
    description: "Every achievement feels bigger when celebrated together as one team.",
    link: "/career",
    focusY: 0.82,
  },
  {
    image: "/images/shared image (3).jpg",
    title: "Together We Thrive",
    description: "A welcoming workspace built on respect, laughter, and teamwork.",
    link: "/career",
    focusY: 0.56,
  },
  {
    image: "/images/shared image (4).jpg",
    title: "Creative Culture",
    description: "Ideas flow freely in an open, encouraging studio environment.",
    link: "/career",
    focusY: 0.82,
  },
  {
    image: "/images/shared image (5).jpg",
    title: "Memorable Gatherings",
    description: "Creating lasting bonds and happy memories outside daily sprints.",
    link: "/career",
    focusY: 0.38,
  },
  {
    image: "/images/shared image (6).jpg",
    title: "Stronger Together",
    description: "Unity, trust, and positive vibes powering everything we build.",
    link: "/career",
    focusY: 0.22,
  },
];

export default function OfficeExperience() {
  return (
    <section className="section-spacing bg-[#040B16] relative overflow-hidden border-y border-white/10">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-[420px] h-[420px] bg-blue-600/15 rounded-full blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[420px] h-[420px] bg-cyan-500/10 rounded-full blur-[130px]"
      />

      {/* Section Header */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 text-center mb-8 md:mb-12">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 mb-3">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Our Culture &amp; Workspace
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
          Experience Life at{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
            Techomax
          </span>
        </h2>
        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
          Drag to spin the 3D globe and explore moments from our studio, celebrations, and engineering culture.
        </p>
      </div>

      {/* 3D Interactive InfiniteMenu Globe */}
      <div className="relative w-full h-[400px] sm:h-[520px] lg:h-[620px] z-10">
        <InfiniteMenu
          items={OFFICE_GALLERY_ITEMS}
          count={140}
          tileSize={0.65}
          roundness={0.22}
          zoom={1.55}
          pullBack={0.9}
          stretch={0.55}
          inertia={0.6}
          autoplay={3.5}
          grayscale
          dim={0.45}
          intro
          showInfo
          theme="dark"
          accentColor="#3B82F6"
        />
      </div>
    </section>
  );
}
