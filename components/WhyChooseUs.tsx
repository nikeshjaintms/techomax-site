"use client";
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const pyramidTiers = [
  {
    id: 1,
    num: '15+',
    labelLine1: 'Years of',
    labelLine2: 'Experience',
    frontPath: 'M 350,25 L 235,175 L 465,175 Z',
    gradStart: '#2F6BFF',
    gradEnd: '#123B8F',
    numY: 98,
    label1Y: 130,
    label2Y: 150,
    numSize: 36,
    labelSize: 14.5,
    delay: 1.0,
  },
  {
    id: 2,
    num: '540+',
    labelLine1: 'Successful',
    labelLine2: 'Projects',
    frontPath: 'M 228,185 L 472,185 L 552,300 L 148,300 Z',
    gradStart: '#1A4FCF',
    gradEnd: '#123B8F',
    numY: 236,
    label1Y: 265,
    label2Y: 283,
    numSize: 40,
    labelSize: 16,
    delay: 0.7,
  },
  {
    id: 3,
    num: '245+',
    labelLine1: 'Trusted',
    labelLine2: 'Clients',
    frontPath: 'M 140,310 L 560,310 L 640,425 L 60,425 Z',
    gradStart: '#123B8F',
    gradEnd: '#0D2E70',
    numY: 360,
    label1Y: 389,
    label2Y: 407,
    numSize: 42,
    labelSize: 17,
    delay: 0.4,
  },
  {
    id: 4,
    num: '88+',
    labelLine1: 'IT',
    labelLine2: 'Professionals',
    frontPath: 'M 52,435 L 648,435 L 728,550 L -28,550 Z',
    gradStart: '#0D2E70',
    gradEnd: '#081C46',
    numY: 484,
    label1Y: 513,
    label2Y: 531,
    numSize: 44,
    labelSize: 18,
    delay: 0.1,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-spacing px-4 sm:px-6 md:px-16 lg:px-20 relative bg-white overflow-hidden font-sans">

      <div className="max-w-[1340px] w-full mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Text Narrative */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="section-subtitle mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-600 inline-block mr-1" />
                <span>The Techomax Advantage</span>
              </div>

              <h2 className="section-title mb-6">
                Unlock Scalable Digital Growth With{' '}
                <span className="text-blue-gradient">
                  Techomax Solution
                </span>
              </h2>

              <p className="text-slate-500 text-base md:text-lg lg:text-[20px] font-light leading-relaxed mb-6">
                We engineer custom web platforms, native and cross-platform mobile apps, and intelligent enterprise systems built around real business outcomes. By uniting product strategy with disciplined engineering, we help teams streamline operations and deliver standout user experiences.
              </p>

              <p className="text-slate-500 text-base md:text-lg lg:text-[20px] font-light leading-relaxed mb-10">
                Trusted by organizations worldwide since 2012, we take ownership from architecture and UI/UX design through deployment and long-term optimization—ensuring every release is fast, secure, and built to scale.
              </p>

              <Link href="/about" className="btn-primary-luxury group">
                <span>Learn More</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Pyramid Graphic */}
          <div className="lg:col-span-6 flex items-center justify-center px-2 sm:px-0">
            <div className="w-full max-w-[280px] sm:max-w-[380px] md:max-w-[560px] lg:max-w-[760px] mx-auto relative">
              <svg
                className="w-full h-auto overflow-visible filter drop-shadow-[0_20px_35px_rgba(37,99,235,0.2)]"
                viewBox="-48 10 816 610"
                preserveAspectRatio="xMidYMid meet"
                aria-label="Techomax experience statistics"
              >
                <defs>
                  {pyramidTiers.map((tier) => (
                    <linearGradient key={`grad-${tier.id}`} id={`pyrGrad-${tier.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={tier.gradStart} />
                      <stop offset="100%" stopColor={tier.gradEnd} />
                    </linearGradient>
                  ))}
                  <filter id="softGroundBlur" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="14" />
                  </filter>
                </defs>

                <motion.ellipse
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 0.25, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  cx="350"
                  cy="585"
                  rx="340"
                  ry="24"
                  fill="#0F172A"
                  filter="url(#softGroundBlur)"
                />

                {pyramidTiers.map((tier) => (
                  <motion.g
                    key={tier.id}
                    initial={{ opacity: 0, y: 70, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: tier.delay, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ scale: 1.02, y: -4 }}
                    className="cursor-pointer transition-transform duration-300"
                  >
                    <path
                      d={tier.frontPath}
                      fill={`url(#pyrGrad-${tier.id})`}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      strokeOpacity="0.7"
                    />
                    <motion.text
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: tier.delay + 0.2 }}
                      x="350"
                      y={tier.numY}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      className="font-bold font-heading drop-shadow-md"
                      style={{ fontSize: `${tier.numSize}px` }}
                    >
                      {tier.num}
                    </motion.text>
                    <motion.text
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: tier.delay + 0.3 }}
                      x="350"
                      y={tier.label1Y}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      opacity="0.95"
                      className="font-semibold tracking-wide"
                      style={{ fontSize: `${tier.labelSize}px` }}
                    >
                      {tier.labelLine1}
                    </motion.text>
                    <motion.text
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: tier.delay + 0.35 }}
                      x="350"
                      y={tier.label2Y}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      opacity="0.95"
                      className="font-semibold tracking-wide"
                      style={{ fontSize: `${tier.labelSize}px` }}
                    >
                      {tier.labelLine2}
                    </motion.text>
                  </motion.g>
                ))}
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
