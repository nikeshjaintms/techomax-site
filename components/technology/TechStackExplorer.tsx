"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone,
  Layout,
  Server,
  Database,
  Cloud,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import TechInteractiveFlipCard from './TechInteractiveFlipCard';
import TechCardGridSlider from './TechCardGridSlider';
import {
  AppleIcon,
  AndroidIcon,
  FlutterIcon,
  ReactIcon,
  VuejsIcon,
  HtmlIcon,
  CssIcon,
  JavaScriptIcon,
  AngularIcon,
  LaravelIcon,
  NodejsIcon,
  JavaIcon,
  PythonIcon,
  DotNetIcon,
  CodeIgniterIcon,
  MySqlIcon,
  FirebaseIcon,
  MongoDbIcon,
  PostgreSqlIcon,
  AwsIcon,
  GoogleCloudIcon,
  SeoIcon,
  SmmIcon,
  OpenAiIcon,
  TensorFlowIcon,
  PyTorchIcon
} from '../icons/TechIcons';

export default function TechStackExplorer() {
  const [activeTab, setActiveTab] = useState('frontend');

  const tabs = [
    { id: 'frontend', label: 'Frontend', icon: Layout },
    { id: 'backend', label: 'Backend', icon: Server },
    { id: 'database', label: 'Database', icon: Database },
    { id: 'cloud', label: 'Cloud', icon: Cloud },
    { id: 'mobile', label: 'Mobile', icon: Smartphone },
    { id: 'marketing', label: 'Marketing', icon: TrendingUp },
  ];

  const explorerData: Record<string, Array<{
    name: string;
    category: string;
    icon: React.FC<{ size?: number; className?: string }>;
    tagline: string;
    features: string[];
    performanceScore: string;
  }>> = {
    frontend: [
      {
        name: 'React JS',
        category: 'SPA Framework',
        icon: ReactIcon,
        tagline: 'Virtual DOM & Component-Driven Architecture',
        features: ['Ultra-fast rendering', 'Modular reusable components', 'State management with Redux/Zustand'],
        performanceScore: '99/100 Lighthouse'
      },
      {
        name: 'Vue.js',
        category: 'Progressive Framework',
        icon: VuejsIcon,
        tagline: 'Lightweight 20KB Core & Instant Loading Speed',
        features: ['Two-way reactive data binding', 'Ultra-lightweight bundle', 'Seamless integration in existing apps'],
        performanceScore: '20KB Bundle Size'
      },
      {
        name: 'HTML5',
        category: 'Web Markup Standard',
        icon: HtmlIcon,
        tagline: 'Semantic HTML5 Architecture & Native App Capabilities',
        features: ['Accessible markup standards', 'Rich media & canvas support', 'Cross-browser universal compatibility'],
        performanceScore: '100% W3C Validated'
      },
      {
        name: 'CSS3',
        category: 'Styling & Animations',
        icon: CssIcon,
        tagline: 'Modern Responsive Layouts & GPU-Accelerated Animations',
        features: ['Flexbox & Grid responsive systems', 'Custom variables & design tokens', 'Backward compatible architecture'],
        performanceScore: '60 FPS Transitions'
      },
      {
        name: 'JavaScript (ES6+)',
        category: 'Core Web Language',
        icon: JavaScriptIcon,
        tagline: 'Dynamic UI/UX & Asynchronous Frontend Logic',
        features: ['Non-blocking async/await', 'Rich client-side interactivity', 'Seamless backend API communication'],
        performanceScore: 'Enterprise Reliability'
      },
      {
        name: 'Angular JS',
        category: 'Enterprise MVC',
        icon: AngularIcon,
        tagline: 'Robust End-to-End Enterprise SPA Platform',
        features: ['Built-in dependency injection', 'Strict TypeScript type safety', 'Modular enterprise scalability'],
        performanceScore: 'High-Load Ready'
      }
    ],
    backend: [
      {
        name: 'Laravel',
        category: 'PHP Framework',
        icon: LaravelIcon,
        tagline: 'Agile E-Commerce & Secure RESTful API Engines',
        features: ['Eloquent ORM relational modeling', 'Built-in OAuth & JWT token security', 'Seamless automated database migration'],
        performanceScore: 'Zero Point of Failure'
      },
      {
        name: 'Node JS',
        category: 'Runtime Environment',
        icon: NodejsIcon,
        tagline: 'High-Throughput Asynchronous Microservices',
        features: ['Event-driven non-blocking I/O', 'High concurrency for chat & streaming', 'Unified JavaScript fullstack ecosystem'],
        performanceScore: '10k+ Req/Sec'
      },
      {
        name: 'Java',
        category: 'Enterprise Backend',
        icon: JavaIcon,
        tagline: 'Mission-Critical Banking & Healthcare Software Systems',
        features: ['Multi-threaded high concurrency', 'Unmatched security & JVM reliability', 'Scalable microservices with Spring Boot'],
        performanceScore: '99.99% Availability'
      },
      {
        name: 'Python',
        category: 'AI & Backend',
        icon: PythonIcon,
        tagline: 'Data Science, Machine Learning & Scalable APIs',
        features: ['AI/ML integration (PyTorch/TensorFlow)', 'FastAPI & Django high-speed routers', 'Advanced data processing pipelines'],
        performanceScore: 'AI-Ready Architecture'
      },
      {
        name: '.NET (ASP.NET)',
        category: 'Microsoft Enterprise',
        icon: DotNetIcon,
        tagline: 'Power-Packed ASP.NET Custom eCommerce & Enterprise Apps',
        features: ['Cross-platform .NET Core execution', 'High-speed compiled execution', 'Enterprise authentication with Azure AD'],
        performanceScore: 'Microsoft Certified'
      },
      {
        name: 'CodeIgniter',
        category: 'Lightweight PHP',
        icon: CodeIgniterIcon,
        tagline: 'Fast Footprint & Minimal Configuration PHP Framework',
        features: ['Near-zero configuration overhead', 'Ultra-fast server execution', 'Secure MVC architecture'],
        performanceScore: '< 50ms Boot Time'
      }
    ],
    database: [
      {
        name: 'MySQL',
        category: 'Relational Database',
        icon: MySqlIcon,
        tagline: 'ACID-Compliant Relational Database for Commercial Software',
        features: ['Proven reliability for enterprise web apps', 'High-performance query indexing', 'Seamless replication & clustering'],
        performanceScore: 'ACID Compliant'
      },
      {
        name: 'Firebase',
        category: 'Realtime NoSQL',
        icon: FirebaseIcon,
        tagline: 'Realtime JSON Cloud Database with IAM Data Protection',
        features: ['Real-time live synchronization', 'Identity & Access Management (IAM)', 'Serverless cloud functions integration'],
        performanceScore: 'Real-Time Sync'
      },
      {
        name: 'MongoDB',
        category: 'NoSQL Document Store',
        icon: MongoDbIcon,
        tagline: 'High-Scale Flexible Document Database for Big Data',
        features: ['Dynamic JSON document schema', 'Horizontal sharding & replication', 'Advanced aggregation pipelines'],
        performanceScore: 'Petabyte Scalable'
      },
      {
        name: 'PostgreSQL',
        category: 'Advanced SQL',
        icon: PostgreSqlIcon,
        tagline: 'Data Integrity, Advanced Querying & Native JSONB Support',
        features: ['Full-text search & JSONB data querying', 'High concurrency MVCC architecture', 'Strict data integrity validation'],
        performanceScore: 'Enterprise Integrity'
      }
    ],
    cloud: [
      {
        name: 'Amazon Web Services',
        category: 'AWS Infrastructure',
        icon: AwsIcon,
        tagline: 'Comprehensive Cloud Services, Lambda Serverless & Redshift AI',
        features: ['EC2, ECS & Kubernetes orchestration', 'Amazon Redshift & Athena data analytics', 'Global CloudFront CDN edge delivery'],
        performanceScore: 'Global AWS Tier-1'
      },
      {
        name: 'Google Cloud Platform',
        category: 'GCP Cloud',
        icon: GoogleCloudIcon,
        tagline: 'High-Performance Cloud Infrastructure & Predictive ML Workloads',
        features: ['Cost-optimized workload autoscaling', 'Built-in Google AI & BigQuery analytics', 'Google global fiber-optic infrastructure'],
        performanceScore: '99.995% Google SLA'
      }
    ],
    mobile: [
      {
        name: 'iOS Technology',
        category: 'Apple Mobile App',
        icon: AppleIcon,
        tagline: 'Engage a Tech-Savvy Global Audience with Native iOS Apps',
        features: ['Swift & Objective-C native performance', 'Apple Human Interface Guidelines (HIG)', 'Hardware-accelerated graphics & security'],
        performanceScore: '60 FPS Native UI'
      },
      {
        name: 'Android Technology',
        category: 'Google Android App',
        icon: AndroidIcon,
        tagline: 'High-Impact, Result-Driven Android Apps for All Business Sectors',
        features: ['Kotlin & Java Android OS optimization', 'Expansive compatibility across devices', 'Custom hardware sensor integrations'],
        performanceScore: 'Wide Market Reach'
      },
      {
        name: 'Flutter Technology',
        category: 'Cross-Platform SDK',
        icon: FlutterIcon,
        tagline: 'Fluid User Experiences Across iOS & Android from a Single Codebase',
        features: ['Skia graphics rendering engine', 'Hot reload rapid iteration', 'Native performance without compromise'],
        performanceScore: 'Single Codebase'
      }
    ],
    marketing: [
      {
        name: 'Search Engine Optimization',
        category: 'Organic Search (SEO)',
        icon: SeoIcon,
        tagline: 'Customer-Focused SEO Strategy to Rank Your Website on Page 1',
        features: ['Technical SEO & core web vitals speed', 'Keyword intent targeting & niche reach', 'Inbound marketing & organic authority'],
        performanceScore: 'Page #1 Ranking'
      },
      {
        name: 'Social Media Marketing',
        category: 'Social Conversion (SMM)',
        icon: SmmIcon,
        tagline: 'Omnichannel Social Campaigns Across FB, IG, X, LinkedIn & YT',
        features: ['Data-driven audience engagement', 'High-converting social sales funnels', 'Real-time ROI & analytics reporting'],
        performanceScore: '24/7 Conversion'
      }
    ]
  };

  const activeItems = explorerData[activeTab] || [];

  return (
    <section id="stack-explorer" className="section-spacing px-6 lg:px-12 bg-white relative overflow-hidden border-b border-[rgba(41,98,255,0.08)]">
      {/* Subtle Background Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-[#F8FAFF] to-transparent pointer-events-none -z-10" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 text-blue-600 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4"
          >
            <Sparkles size={15} />
            <span>Interactive Technology Stack</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
          >
            Technology <span className="text-blue-600">Stack Explorer</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed"
          >
            Select a technology domain below to inspect our enterprise specifications, architectural benefits, and performance metrics.
          </motion.p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-16">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-3.5 rounded-2xl font-bold text-sm sm:text-base flex items-center gap-2.5 transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'text-white bg-slate-800 shadow-[0_10px_25px_rgba(8,28,70,0.25)]'
                    : 'text-slate-500 bg-slate-50 hover:bg-[#E2EBFB] hover:text-slate-800'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-[#60A5FA]' : 'text-slate-500'} />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeTabGlow"
                    className="absolute -bottom-1 left-4 right-4 h-0.5 bg-blue-600 rounded-full shadow-[0_0_10px_#2962FF]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Cards Content Slider (Single row of 3 cards per view) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="w-full"
          >
            <TechCardGridSlider>
              {activeItems.map((item) => (
                <div key={item.name} className="flex w-full h-full">
                  <TechInteractiveFlipCard
                    name={item.name}
                    category={item.category}
                    icon={item.icon}
                    seoContent={item.tagline}
                    features={item.features}
                    metric={item.performanceScore}
                  />
                </div>
              ))}
            </TechCardGridSlider>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
