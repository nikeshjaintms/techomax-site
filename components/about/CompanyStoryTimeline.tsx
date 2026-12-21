"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "motion/react";

interface Milestone {
  year: string;
  title: string;
  desc: string;
  images: string[];
}

const milestones: Milestone[] = [
  {
    year: "2012",
    title: "A Year of Beginnings and Vision",
    desc: "Techomax Solution was founded in Bharuch with a vision to build robust, high-performance web products for startups and enterprises. We started our journey focusing on delivering unparalleled quality. The early days were marked by intense collaboration and a drive to establish our footprint in the tech industry.",
    images: ["/images/team_culture_office.png", "/images/modern_office_techomax.png"],
  },
  {
    year: "2015",
    title: "A Year of Enterprise Scaling",
    desc: "We pivoted towards heavy-duty enterprise cloud developments, ERP builds, and mission-critical logistics infrastructures. Our team grew significantly to meet demand, moving into a state-of-the-art office space designed for agile workflows.",
    images: ["/images/modern_office_techomax.png", "/images/about_hero_3d_ai.png"],
  },
  {
    year: "2018",
    title: "A Year of Global Recognition",
    desc: "Expanded into international markets, establishing robust development workflows with partners in North America and EMEA. Reached a major milestone of 100+ active enterprise clients and launched our flagship SaaS infrastructure platform.",
    images: ["/images/team_culture_office.png", "/images/modern_office_techomax.png"],
  },
  {
    year: "2022",
    title: "A Year of Massive Expansion",
    desc: "Inaugated dedicated R&D centers and doubled our senior engineering headcount to support complex multi-cloud clients across 8+ countries globally. Hosted our first international hackathon to drive internal innovation.",
    images: ["/images/about_hero_3d_ai.png", "/images/team_culture_office.png"],
  },
  {
    year: "2026",
    title: "A Year of AI Integration",
    desc: "Integrating agentic AI networks, custom LLMs, and autonomous deployment loops directly into enterprise pipelines. Defining the next generation of intelligent software while maintaining our core values of trust and excellence.",
    images: ["/images/modern_office_techomax.png", "/images/about_hero_3d_ai.png"],
  },
];

export default function CompanyStoryTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % milestones.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section
      id="our-journey"
      className="section-spacing relative bg-white font-sans overflow-hidden"
    >
      <div className="max-w-[1200px] w-full mx-auto px-5 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16 flex flex-col items-center">
          <div className="section-subtitle justify-center">
            Built on Trust. Elevated by Tech.
          </div>
          <h2 className="section-title mb-4 md:mb-6">
            Growth <span className="text-blue-gradient">Over The Years</span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base md:text-lg max-w-4xl mx-auto leading-relaxed">
            Since 2012, Techomax has transformed from a bold idea into a powerhouse of IT innovation. Our history is marked by consistent growth, strategic enterprise achievements, and an evolving portfolio of AI and cloud solutions. Today, we stand as a reflection of our past successes and a beacon for future progress, remaining more committed than ever to engineering excellence in everything we build.
          </p>
        </div>

        {/* Mobile Year Pill Selector */}
        <div className="flex md:hidden flex-wrap justify-center gap-2 mb-6">
          {milestones.map((m, idx) => (
            <button
              key={m.year}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                idx === activeIdx
                  ? "bg-blue-gradient text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {m.year}
            </button>
          ))}
        </div>

        {/* Horizontal Timeline Tracker (Mobile + Desktop) */}
        <div className="relative mb-8 md:mb-12 mx-auto max-w-[900px] h-10">
          {/* Gradient Base Line */}
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[rgba(18,59,143,0.15)] to-transparent -translate-y-1/2" />

          {/* Active Progress Line */}
          <motion.div
            className="absolute top-1/2 left-0 h-[2px] bg-blue-gradient -translate-y-1/2 origin-left"
            initial={{ width: "10%" }}
            animate={{
              width: `${10 + (activeIdx / (milestones.length - 1)) * 80}%`,
            }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          />

          {/* Timeline Nodes */}
          {milestones.map((m, idx) => {
            const isActive = idx === activeIdx;
            const isPast = idx < activeIdx;
            const leftPos = `${10 + (idx / (milestones.length - 1)) * 80}%`;

            return (
              <div
                key={m.year}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center w-8 h-8 z-10 cursor-pointer group"
                style={{ left: leftPos }}
                onClick={() => setActiveIdx(idx)}
              >
                <div
                  className={`w-[18px] h-[18px] rounded-full border-[3px] transition-colors duration-300 flex items-center justify-center ${
                    isActive || isPast
                      ? "border-blue-600 bg-white"
                      : "border-[rgba(18,59,143,0.15)] bg-white group-hover:border-blue-600/50"
                  }`}
                >
                  {isActive && (
                    <div className="w-[6px] h-[6px] rounded-full bg-blue-600" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Content Section - HORIZONTAL SLIDING CAROUSEL (Same animation on mobile & desktop, strict 20% slide width) */}
        <div
          className="relative w-full overflow-hidden rounded-2xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div
            className="flex w-[500%] items-start"
            animate={{ x: `-${activeIdx * 20}%` }}
            transition={{ type: "spring", stiffness: 70, damping: 20 }}
          >
            {milestones.map((milestone) => (
              <div
                key={milestone.year}
                className="w-1/5 basis-1/5 max-w-[20%] min-w-0 shrink-0 box-border grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center px-1 sm:px-4 md:px-10 py-3 overflow-hidden"
              >
                {/* Text Info (Left side) */}
                <div className="lg:col-span-6 min-w-0 flex flex-col justify-start text-left pt-1">
                  <h3 className="text-5xl sm:text-6xl md:text-7xl font-bold font-heading text-slate-800 mb-3 md:mb-4">
                    {milestone.year}
                  </h3>
                  <h4 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-slate-800 mb-4 md:mb-6 leading-tight break-words">
                    {milestone.title}
                  </h4>
                  <p className="text-sm sm:text-base md:text-[17px] text-slate-500 leading-relaxed font-normal break-words">
                    {milestone.desc}
                  </p>
                </div>

                {/* Images Collage (Right side) - Auto Vertical Marquee on both mobile & desktop */}
                <div className="lg:col-span-6 min-w-0 w-full grid grid-cols-2 gap-3 lg:gap-4 relative h-[320px] sm:h-[380px] md:h-[450px] lg:h-[500px] overflow-hidden rounded-2xl group">
                  {/* Fade masks */}
                  <div className="absolute top-0 left-0 w-full h-16 md:h-24 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-full h-16 md:h-24 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />

                  {/* Column 1 - Slides Up */}
                  <motion.div
                    animate={{ y: ["0%", "-50%"] }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="flex flex-col gap-3 lg:gap-4 pt-10 md:pt-12 min-w-0"
                  >
                    {[
                      ...milestone.images,
                      ...milestone.images,
                      ...milestone.images,
                      ...milestone.images,
                    ].map((img, i) => (
                      <div
                        key={i}
                        className={`relative rounded-[16px] overflow-hidden bg-slate-50 ${
                          i % 2 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"
                        } shadow-sm shrink-0`}
                      >
                        <Image
                          src={img}
                          alt={milestone.title}
                          fill
                          sizes="(max-width: 768px) 30vw, 14vw"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </motion.div>

                  {/* Column 2 - Slides Down */}
                  <motion.div
                    animate={{ y: ["-50%", "0%"] }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="flex flex-col gap-3 lg:gap-4 min-w-0"
                  >
                    {[
                      ...milestone.images,
                      ...milestone.images,
                      ...milestone.images,
                      ...milestone.images,
                    ]
                      .reverse()
                      .map((img, i) => (
                        <div
                          key={i}
                          className={`relative rounded-[16px] overflow-hidden bg-slate-50 ${
                            i % 2 === 0 ? "aspect-[4/3]" : "aspect-[4/5]"
                          } shadow-sm shrink-0`}
                        >
                          <Image
                            src={img}
                            alt={milestone.title}
                            fill
                            sizes="(max-width: 768px) 30vw, 14vw"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ))}
                  </motion.div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
