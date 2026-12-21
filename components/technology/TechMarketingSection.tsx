"use client";
import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp } from 'lucide-react';
import { SeoIcon, SmmIcon } from '../icons/TechIcons';
import TechInteractiveFlipCard from './TechInteractiveFlipCard';
import TechCardGridSlider from './TechCardGridSlider';

export default function TechMarketingSection() {
  const marketingServices = [
    {
      name: 'SEO',
      subtitle: 'Search Engine Optimization',
      icon: SeoIcon,
      badge: 'Page 1 Organic Ranking',
      seoContent:
        'SEO is very customer-focused and can help you better target that niche of internet users. We are the best digital marketing company in Surat and we optimize your website and provide top-level SEO Service to rank your website on page 1. The main goal is to boost interaction and assess the effectiveness of social media with a targeted audience that has successfully converted into a paying customer.',
      highlights: [
        'Comprehensive technical & on-page SEO audits',
        'High-authority link building & domain rating growth',
        'Top-10 organic keyword ranking performance guarantees'
      ],
      metric: '300% Organic Growth'
    },
    {
      name: 'Social Media Marketing',
      subtitle: 'SMM & Paid Customer Acquisition',
      icon: SmmIcon,
      badge: 'High Conversion ROI',
      seoContent:
        'With our customized digital marketing techniques, we create targeted social media campaigns across LinkedIn, Instagram, and Meta ecosystems designed to engage high-value prospects and convert them into long-term loyal clients.',
      highlights: [
        'Targeted B2B LinkedIn & Meta ad campaigns',
        'Creative brand storytelling & conversion funnels',
        'Real-time ROI attribution & analytical reporting'
      ],
      metric: '5x Return On Ad Spend'
    },
    {
      name: 'PPC Performance Ads',
      subtitle: 'Google Ads & Paid Search',
      icon: TrendingUp,
      badge: 'Precision Targeting',
      seoContent:
        'We engineer data-driven Google Search, Display, and Performance Max ad campaigns with continuous A/B bidding optimization to capture high-intent buyers at the lowest CPA.',
      highlights: [
        'Google Ads & Performance Max algorithmic bidding',
        'Conversion Rate Optimization (CRO) landing pages',
        'Real-time keyword attribution & CPA reduction'
      ],
      metric: '4.8x Return On Ad Spend'
    },
    {
      name: 'Content & CRO',
      subtitle: 'Conversion Rate Engineering',
      icon: SeoIcon,
      badge: 'High Conversion',
      seoContent:
        'We blend data-driven content strategies with user-experience funnels to transform organic visitors into qualified enterprise leads and paying customers.',
      highlights: [
        'Full-funnel copywriting & authority blogging',
        'A/B testing on call-to-actions & checkout funnels',
        'Heatmap analytics & behavioral UX optimization'
      ],
      metric: '+65% Conversion Lift'
    }
  ];

  return (
    <section id="marketing-technologies" className="scroll-mt-28 section-spacing px-6 lg:px-12 bg-slate-50 relative overflow-hidden border-b border-[rgba(47,107,255,0.08)]">
      {/* Background Accent Glow */}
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
              <TrendingUp size={14} />
              <span>DIGITAL GROWTH TECHNOLOGIES</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
            >
              Marketing <span className="bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] bg-clip-text text-transparent">& SEO Ecosystem</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-500 max-w-lg font-normal"
          >
            We accelerate organic visibility and customer acquisition through top-tier SEO and data-driven social media marketing campaigns.
          </motion.p>
        </div>

        {/* 4 Marketing Services Slider */}
        <TechCardGridSlider>
          {marketingServices.map((service) => (
            <div key={service.name} className="flex w-full h-full">
              <TechInteractiveFlipCard
                name={service.name}
                subtitle={service.subtitle}
                icon={service.icon}
                badge={service.badge}
                seoContent={service.seoContent}
                highlights={service.highlights}
                metric={service.metric}
              />
            </div>
          ))}
        </TechCardGridSlider>
      </div>
    </section>
  );
}
