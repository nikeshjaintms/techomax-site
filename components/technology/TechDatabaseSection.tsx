"use client";
import React from 'react';
import { motion } from 'motion/react';
import { Database } from 'lucide-react';
import {
  MySqlIcon,
  FirebaseIcon,
  MongoDbIcon,
  PostgreSqlIcon
} from '../icons/TechIcons';
import TechInteractiveFlipCard from './TechInteractiveFlipCard';
import TechCardGridSlider from './TechCardGridSlider';

export default function TechDatabaseSection() {
  const dbTechs = [
    {
      name: 'MySQL',
      category: 'Relational Database Engine',
      icon: MySqlIcon,
      badge: 'ACID Compliant',
      seoContent:
        'We build high-availability MySQL database clusters with automated replication, ACID transaction compliance, and strict enterprise security schemas.',
      highlights: ['Strict ACID Transactional Integrity & Relational Schemas', 'Automated Master-Slave Replication & High Availability', 'Optimized Indexes for Sub-Millisecond Enterprise Queries'],
      spec: 'Sub-millisecond ACID transactional integrity.'
    },
    {
      name: 'Firebase',
      category: 'Google Cloud Real-Time DB',
      icon: FirebaseIcon,
      badge: 'Real-Time Sync',
      seoContent:
        'We leverage Firebase Realtime Database and Cloud Firestore to build zero-latency synchronization engines, instant push messaging, and serverless authentication.',
      highlights: ['Zero-Latency Real-Time Client State Synchronization', 'Serverless Authentication & IAM Security Rules', 'Offline Persistence & Cloud Firestore Scalability'],
      spec: 'Zero-latency real-time client state sync.'
    },
    {
      name: 'PostgreSQL',
      category: 'Advanced Object-Relational DB',
      icon: PostgreSqlIcon,
      badge: 'Enterprise SQL',
      seoContent:
        'Using PostgreSQL, we architect enterprise-scale analytical and transactional databases with custom JSONB indexing, GIS spatial data, and high concurrency.',
      highlights: ['Advanced JSONB Indexing & Unstructured Data Support', 'High-Concurrency Multi-Version Concurrency Control (MVCC)', 'Built-in PostGIS Spatial & Geo-Spatial Analytics'],
      spec: 'Advanced MVCC & JSONB enterprise indexing.'
    },
    {
      name: 'MongoDB',
      category: 'Distributed NoSQL Document DB',
      icon: MongoDbIcon,
      badge: 'High Scalability',
      seoContent:
        'Our MongoDB development services provide horizontal shard scaling, schema-less JSON document flexibility, and real-time aggregation pipelines for big data.',
      highlights: ['Horizontal Sharding & Automated Replica Sets', 'Flexible Schema-Less JSON Document Architecture', 'Real-Time Aggregation Pipelines for Big Data'],
      spec: 'Horizontal sharding for real-time big data.'
    },
    {
      name: 'Firebase',
      category: 'Google Cloud Real-Time DB',
      icon: FirebaseIcon,
      badge: 'Real-Time Sync',
      seoContent:
        'We leverage Firebase Realtime Database and Cloud Firestore to build zero-latency synchronization engines, instant push messaging, and serverless authentication.',
      highlights: ['Zero-Latency Real-Time Client State Synchronization', 'Serverless Authentication & IAM Security Rules', 'Offline Persistence & Cloud Firestore Scalability'],
      spec: 'Zero-latency real-time client state sync.'
    }
  ];

  return (
    <section id="database-technologies" className="scroll-mt-28 section-spacing px-6 lg:px-12 bg-slate-50 relative overflow-hidden border-b border-[rgba(47,107,255,0.08)]">
      {/* Decorative Glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-gradient-to-r from-[#2F6BFF]/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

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
              <Database size={14} />
              <span>DATABASE ARCHITECTURES</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
            >
              Database Engineering <span className="bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] bg-clip-text text-transparent">& Storage</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-500 max-w-lg font-normal"
          >
            We deploy secure, scalable relational and NoSQL databases designed for zero-dataloss reliability and sub-millisecond query performance.
          </motion.p>
        </div>

        {/* Database Technologies Slider (Single row of 3 cards per view) */}
        <TechCardGridSlider>
          {dbTechs.map((tech) => (
            <div key={tech.name} className="flex w-full h-full">
              <TechInteractiveFlipCard
                name={tech.name}
                category={tech.category}
                icon={tech.icon}
                badge={tech.badge}
                seoContent={tech.seoContent}
                highlights={tech.highlights}
                spec={tech.spec}
              />
            </div>
          ))}
        </TechCardGridSlider>
      </div>
    </section>
  );
}
