"use client";
import React from 'react';
import { motion } from 'motion/react';
import { Cloud } from 'lucide-react';
import { GoogleCloudIcon, AwsIcon } from '../icons/TechIcons';
import TechInteractiveFlipCard from './TechInteractiveFlipCard';
import TechCardGridSlider from './TechCardGridSlider';

export default function TechCloudSection() {
  const cloudPlatforms = [
    {
      name: 'Google Cloud',
      tier: 'Cloud Tier 1',
      icon: GoogleCloudIcon,
      badge: 'GCP Certified',
      accent: 'from-[#4285F4] to-[#34A853]',
      seoContent:
        'We specialize in harnessing Google Cloud Platform (GCP) to offer a comprehensive suite of cloud computing services, autoscaling workloads, and BigQuery analytics that enable businesses to deploy and scale with ease.',
      features: [
        'Google Kubernetes Engine (GKE) container orchestration',
        'Serverless cloud computing with Cloud Functions & Run',
        'BigQuery enterprise data warehousing & ML analytics'
      ],
      metric: '99.99% Multi-Region Uptime'
    },
    {
      name: 'AWS',
      tier: 'Enterprise Cloud',
      icon: AwsIcon,
      badge: 'AWS Partner',
      accent: 'from-[#FF9900] to-[#232F3E]',
      seoContent:
        'Leveraging Amazon Web Services (AWS), we build enterprise cloud architectures featuring EC2 autoscaling, Lambda serverless execution, and multi-region RDS database failover.',
      features: [
        'AWS Lambda high-throughput serverless microservices',
        'Amazon EKS Kubernetes container deployment pipelines',
        'Multi-AZ Amazon RDS & Aurora zero-dataloss storage'
      ],
      metric: 'Multi-AZ Zero Failover'
    },
    {
      name: 'Microsoft Azure',
      tier: 'Enterprise Cloud',
      icon: Cloud,
      badge: 'Azure Partner',
      accent: 'from-[#0089D6] to-[#0072C6]',
      seoContent:
        'Using Microsoft Azure, we architect hybrid cloud infrastructures with Active Directory IAM, Azure Kubernetes Service (AKS), and high-reliability Cosmos DB clusters.',
      features: [
        'Azure Kubernetes Service (AKS) microservices deployment',
        'Enterprise Active Directory & Zero-Trust identity IAM',
        'Global Azure Cosmos DB multi-region replication'
      ],
      metric: '99.99% Enterprise Uptime'
    }
  ];

  return (
    <section id="cloud-infrastructure" className="scroll-mt-28 section-spacing px-6 lg:px-12 bg-white relative overflow-hidden border-b border-[rgba(47,107,255,0.08)]">
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-bl from-[#2F6BFF]/10 to-transparent rounded-full blur-[120px] pointer-events-none" />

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
              <Cloud size={14} />
              <span>CLOUD INFRASTRUCTURE</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
            >
              Cloud & DevOps <span className="bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] bg-clip-text text-transparent">Infrastructure</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-500 max-w-lg font-normal"
          >
            We deploy resilient, multi-region cloud infrastructures that auto-scale under load, enforce zero-trust security, and guarantee 99.99% uptime.
          </motion.p>
        </div>

        {/* 3 Cloud Platforms Grid / Slider */}
        <TechCardGridSlider>
          {cloudPlatforms.map((cloud) => (
            <div key={cloud.name} className="flex w-full h-full">
              <TechInteractiveFlipCard
                name={cloud.name}
                tier={cloud.tier}
                icon={cloud.icon}
                badge={cloud.badge}
                seoContent={cloud.seoContent}
                features={cloud.features}
                metric={cloud.metric}
              />
            </div>
          ))}
        </TechCardGridSlider>
      </div>
    </section>
  );
}
