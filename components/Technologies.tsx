"use client";
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import SectionTitle from '@/components/common/SectionTitle';

const categories = ['All', 'Mobile', 'Cloud Services', 'Digital Marketing', 'Frontend', 'Backend', 'Database'];

const techData = [
  // Mobile
  { name: 'IOS', category: 'Mobile', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apple/apple-original.svg' },
  { name: 'Android', category: 'Mobile', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg' },
  { name: 'Flutter', category: 'Mobile', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },
  
  // Cloud Services
  { name: 'Google Cloud', category: 'Cloud Services', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg' },
  { name: 'AWS', category: 'Cloud Services', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },

  // Digital Marketing
  { name: 'SEO', category: 'Digital Marketing', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/google/google-original.svg' },
  { name: 'Social Media Marketing', category: 'Digital Marketing', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/facebook/facebook-original.svg' },

  // Frontend
  { name: 'HTML5', category: 'Frontend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS3', category: 'Frontend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'Javascript', category: 'Frontend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'Vuejs', category: 'Frontend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg' },
  { name: 'React', category: 'Frontend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Angular', category: 'Frontend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angularjs/angularjs-original.svg' },

  // Backend
  { name: 'Laravel', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg' },
  { name: 'Codeigniter', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/codeigniter/codeigniter-plain.svg' },
  { name: 'Node Js', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'Java', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { name: '.NET', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg' },
  { name: 'Python', category: 'Backend', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },

  // Database
  { name: 'MySQL', category: 'Database', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'Firebase', category: 'Database', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg' },
  { name: 'MongoDB', category: 'Database', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'PostgreSQL', category: 'Database', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
];

export default function Technologies() {
  const [activeCategory, setActiveCategory] = useState('All');
  const shouldReduceMotion = useReducedMotion();

  // Filter tech based on active category
  const filteredTech = activeCategory === 'All'
    ? techData
    : techData.filter(tech => tech.category === activeCategory);

  const needsMarquee = filteredTech.length > 8 && !shouldReduceMotion;

  // We need enough items to make the marquee seamless. 
  // If the list is short and needs a marquee, we duplicate it.
  const getDisplayItems = () => {
    if (!needsMarquee) return filteredTech;

    let items = [...filteredTech];
    while (items.length < 12) {
      items = [...items, ...filteredTech];
    }
    // Duplicate the final array once more to ensure a perfect 50% translation loop
    return [...items, ...items];
  };

  const displayItems = getDisplayItems();

  return (
    <section className="section-spacing bg-white px-4 sm:px-6 relative z-10 overflow-hidden border-t border-[rgba(18,59,143,0.06)]">
      <div className="max-w-7xl w-full mx-auto text-center">

        {/* Section Header */}
        <SectionTitle 
          subtitle="TECH STACK"
          title="Technologies We Work With"
          align="center"
        />

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 md:gap-4 mb-10 sm:mb-16 md:mb-24">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 md:px-6 md:py-2.5 rounded-full text-sm md:text-[15px] font-semibold transition-all duration-300 cursor-pointer ${activeCategory === category
                ? 'bg-blue-gradient text-white shadow-[0_4px_15px_rgba(18,59,143,0.25)]'
                : 'glass-card text-[#123B8F] hover:border-blue-600/30'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

      </div>

      {/* Auto Sliding Marquee Animation or Static Grid */}
      <div className="w-full relative overflow-hidden group">

        {/* Left/Right Fading Gradients for smooth entering/exiting (Only show if marquee is active) */}
        {needsMarquee && (
          <>
            <div className="absolute top-0 bottom-0 left-0 w-16 md:w-48 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 bottom-0 right-0 w-16 md:w-48 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
          </>
        )}

        <motion.div
          animate={needsMarquee ? { x: ["0%", "-50%"] } : { x: "0%" }}
          transition={needsMarquee ? {
            ease: "linear",
            duration: 25,
            repeat: Infinity
          } : {}}
          className={`flex gap-6 md:gap-10 py-4 ${needsMarquee ? 'w-max pr-6 md:pr-10' : 'w-full justify-center flex-wrap'}`}
        >
          {displayItems.map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              className="flex flex-col items-center justify-center gap-4 md:gap-5 w-[140px] h-[140px] md:w-[180px] md:h-[180px] bg-white rounded-[20px] border border-[rgba(18,59,143,0.07)] shadow-[0_4px_16px_rgba(18,59,143,0.06)] hover:shadow-[0_12px_32px_rgba(18,59,143,0.12)] hover:-translate-y-2 hover:border-blue-600/25 transition-all duration-300 shrink-0"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
                <img
                  src={tech.logo}
                  alt={tech.name}
                  loading="lazy"
                  decoding="async"
                  className="max-w-full max-h-full object-contain filter drop-shadow-sm"
                />
              </div>
              <span className="text-sm md:text-base font-bold text-slate-800 text-center px-2">
                {tech.name}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
