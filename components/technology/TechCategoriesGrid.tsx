"use client";
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Smartphone, 
  Layout, 
  Server, 
  Database, 
  Cloud, 
  TrendingUp, 
  ArrowUpRight, 
  Sparkles,
  ShieldCheck,
  Palette,
  Bot,
  Globe,
  ShoppingCart,
  TestTube,
  PenTool,
  GitBranch,
  Layers
} from 'lucide-react';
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
  NextjsIcon,
  TypeScriptIcon,
  ExpressjsIcon,
  RestApiIcon,
  GraphqlIcon,
  SwiftIcon,
  KotlinIcon,
  AzureIcon,
  DockerIcon,
  KubernetesIcon,
  FigmaIcon,
  AdobeXdIcon,
  AdobeAiIcon,
  AdobePsIcon,
  OpenAiIcon,
  TensorFlowIcon,
  PyTorchIcon,
  WordPressIcon,
  ShopifyIcon,
  GitIcon,
  JiraIcon,
  CypressIcon,
  PlaywrightIcon,
  SeleniumIcon
} from '../icons/TechIcons';

export default function TechCategoriesGrid() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const categories = [
    {
      id: 'frontend',
      title: 'Frontend Engineering',
      subtitle: 'Responsive SPA & Progressive Web Applications',
      icon: Layout,
      count: '8 Technologies',
      gradient: 'from-[#3B82F6]/15 via-[#93C5FD]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'React', icon: ReactIcon },
        { name: 'Next.js', icon: NextjsIcon },
        { name: 'Angular', icon: AngularIcon },
        { name: 'Vue.js', icon: VuejsIcon },
        { name: 'HTML5', icon: HtmlIcon },
        { name: 'CSS3', icon: CssIcon },
        { name: 'JavaScript', icon: JavaScriptIcon },
        { name: 'TypeScript', icon: TypeScriptIcon },
      ],
      description: 'Interactive, lightweight frontend architectures built for lightning-fast First Contentful Paint, SEO excellence, and fluid UX.'
    },
    {
      id: 'backend',
      title: 'Backend Architecture',
      subtitle: 'High-Throughput APIs & Microservices Architecture',
      icon: Server,
      count: '9 Technologies',
      gradient: 'from-[#1E40AF]/15 via-[#3B82F6]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'Node.js', icon: NodejsIcon },
        { name: 'Laravel', icon: LaravelIcon },
        { name: 'PHP', icon: CodeIgniterIcon },
        { name: 'Python', icon: PythonIcon },
        { name: 'Java', icon: JavaIcon },
        { name: '.NET', icon: DotNetIcon },
        { name: 'Express.js', icon: ExpressjsIcon },
        { name: 'REST API', icon: RestApiIcon },
        { name: 'GraphQL', icon: GraphqlIcon },
      ],
      description: 'Scalable backend engines with no single point of failure, RESTful & GraphQL APIs, microservices, and enterprise authentication.'
    },
    {
      id: 'mobile',
      title: 'Mobile Development',
      subtitle: 'Native & Hybrid iOS, Android, and Flutter Apps',
      icon: Smartphone,
      count: '6 Technologies',
      gradient: 'from-[#2962FF]/15 via-[#60A5FA]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'Flutter', icon: FlutterIcon },
        { name: 'React Native', icon: ReactIcon },
        { name: 'Android', icon: AndroidIcon },
        { name: 'iOS', icon: AppleIcon },
        { name: 'Swift', icon: SwiftIcon },
        { name: 'Kotlin', icon: KotlinIcon },
      ],
      description: 'High-performance mobile applications with fluid UI/UX, hardware acceleration, offline synchronization, and native APIs.'
    },
    {
      id: 'database',
      title: 'Database Management',
      subtitle: 'Relational & NoSQL Data Storage Architecture',
      icon: Database,
      count: '4 Technologies',
      gradient: 'from-[#0284C7]/15 via-[#38BDF8]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'MySQL', icon: MySqlIcon },
        { name: 'PostgreSQL', icon: PostgreSqlIcon },
        { name: 'MongoDB', icon: MongoDbIcon },
        { name: 'Firebase', icon: FirebaseIcon },
      ],
      description: 'Zero-downtime data migration, ACID compliance, real-time synchronization, and sub-second query indexing.'
    },
    {
      id: 'cloud',
      title: 'Cloud Infrastructure',
      subtitle: 'Serverless, Kubernetes & Multi-Cloud DevOps',
      icon: Cloud,
      count: '5 Technologies',
      gradient: 'from-[#0369A1]/15 via-[#7DD3FC]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'AWS', icon: AwsIcon },
        { name: 'Azure', icon: AzureIcon },
        { name: 'Google Cloud', icon: GoogleCloudIcon },
        { name: 'Docker', icon: DockerIcon },
        { name: 'Kubernetes', icon: KubernetesIcon },
      ],
      description: 'Automated infrastructure, container orchestration, serverless lambdas, and global content delivery networks.'
    },
    {
      id: 'devops',
      title: 'DevOps & Automation',
      subtitle: 'Continuous Integration & Continuous Delivery',
      icon: ShieldCheck,
      count: '5 Technologies',
      gradient: 'from-[#2563EB]/15 via-[#93C5FD]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'CI/CD Pipeline', icon: GitBranch },
        { name: 'Git', icon: GitIcon },
        { name: 'Docker', icon: DockerIcon },
        { name: 'Kubernetes', icon: KubernetesIcon },
        { name: 'DevOps', icon: ShieldCheck },
      ],
      description: 'Automated build pipelines, zero-downtime deployments, infrastructure as code, and continuous automated security scanning.'
    },
    {
      id: 'uiux',
      title: 'UI/UX & Prototyping',
      subtitle: 'Enterprise Design Systems & User-Centered UI',
      icon: Palette,
      count: '4 Technologies',
      gradient: 'from-[#1D4ED8]/15 via-[#60A5FA]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'Figma', icon: FigmaIcon },
        { name: 'Adobe XD', icon: AdobeXdIcon },
        { name: 'Illustrator', icon: AdobeAiIcon },
        { name: 'Photoshop', icon: AdobePsIcon },
      ],
      description: 'High-fidelity interactive prototyping, design tokens, responsive UI libraries, and comprehensive user journey mapping.'
    },
    {
      id: 'ai-ml',
      title: 'AI & ML Systems',
      subtitle: 'Generative AI, Computer Vision & Predictive ML',
      icon: Bot,
      count: '7 Technologies',
      gradient: 'from-[#0284C7]/15 via-[#38BDF8]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'AI & ML', icon: OpenAiIcon },
        { name: 'TensorFlow', icon: TensorFlowIcon },
        { name: 'PyTorch', icon: PyTorchIcon },
        { name: 'Automation', icon: Bot },
        { name: 'Chatbots', icon: Sparkles },
        { name: 'GenAI', icon: OpenAiIcon },
        { name: 'Analytics', icon: TrendingUp },
      ],
      description: 'Intelligent automation, custom LLM fine-tuning, computer vision models, and real-time predictive analytics engines.'
    },
    {
      id: 'cms',
      title: 'CMS & Content Engines',
      subtitle: 'Headless CMS & Enterprise Web Publishing',
      icon: Globe,
      count: '3 Technologies',
      gradient: 'from-[#2962FF]/15 via-[#60A5FA]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'WordPress', icon: WordPressIcon },
        { name: 'Webflow', icon: Globe },
        { name: 'Headless CMS', icon: Layers },
      ],
      description: 'High-speed headless CMS architectures, multi-region content localization, and SEO-optimized editorial workflows.'
    },
    {
      id: 'ecommerce',
      title: 'E-commerce Platforms',
      subtitle: 'High-Conversion Checkout & Commerce APIs',
      icon: ShoppingCart,
      count: '3 Technologies',
      gradient: 'from-[#1E40AF]/15 via-[#3B82F6]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'Shopify', icon: ShopifyIcon },
        { name: 'Magento', icon: ShoppingCart },
        { name: 'Commerce APIs', icon: RestApiIcon },
      ],
      description: 'Scalable commerce storefronts, secure payment gateway integrations, real-time inventory management, and fast checkouts.'
    },
    {
      id: 'testing',
      title: 'QA & Automated Testing',
      subtitle: 'End-to-End Test Automation & Performance QA',
      icon: TestTube,
      count: '4 Technologies',
      gradient: 'from-[#0369A1]/15 via-[#7DD3FC]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'Cypress', icon: CypressIcon },
        { name: 'Playwright', icon: PlaywrightIcon },
        { name: 'Selenium', icon: SeleniumIcon },
        { name: 'Load Testing', icon: TestTube },
      ],
      description: 'Rigorous continuous quality assurance with E2E automation, load simulation, accessibility auditing, and security testing.'
    },
    {
      id: 'tools',
      title: 'Collaboration & Tools',
      subtitle: 'Agile Project Tracking & Development Suites',
      icon: PenTool,
      count: '4 Technologies',
      gradient: 'from-[#2563EB]/15 via-[#93C5FD]/10 to-transparent',
      borderGlow: 'hover:border-blue-600',
      badgeColor: 'bg-blue-600/10 text-blue-600',
      technologies: [
        { name: 'Git / GitHub', icon: GitIcon },
        { name: 'Jira Agile', icon: JiraIcon },
        { name: 'REST APIs', icon: RestApiIcon },
        { name: 'CI/CD Tools', icon: ShieldCheck },
      ],
      description: 'World-class project collaboration suites, continuous monitoring, API inspection tools, and agile milestone tracking.'
    }
  ];

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="ecosystem" className="section-spacing bg-[#F7FAFF] relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#2F6BFF]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#3CCBFF]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1360px] w-full mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4"
          >
            <Sparkles size={14} />
            <span>TECHNOLOGY ECOSYSTEM</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 font-heading tracking-tight"
          >
            Technologies <span className="bg-gradient-to-r from-[#2F6BFF] to-[#3CCBFF] bg-clip-text text-transparent">We Master</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed"
          >
            Interactive technology categories displayed as premium glass cards. Each category is engineered for enterprise scalability, military-grade security, and rapid delivery.
          </motion.p>
        </div>

        {/* Premium Glass Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => handleScrollToSection(category.id)}
                className={`group relative rounded-[24px] p-8 bg-white/80 backdrop-blur-2xl border border-[rgba(47,107,255,0.12)] shadow-[0_15px_40px_rgba(8,28,70,0.06)] hover:shadow-[0_25px_60px_rgba(47,107,255,0.22)] hover:-translate-y-2.5 transition-all duration-500 cursor-pointer overflow-hidden ${category.borderGlow}`}
              >
                {/* Animated Gradient Sweep on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                {/* Top Header */}
                <div className="flex items-start justify-between mb-6 relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-slate-800 text-white flex items-center justify-center shadow-lg group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                    <Icon size={26} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 border border-blue-600/20">
                      {category.count}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-slate-50 group-hover:bg-blue-600 text-slate-800 group-hover:text-white flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Category Title & Subtitle */}
                <div className="relative z-10 mb-6">
                  <h3 className="text-2xl font-black text-slate-800 font-heading group-hover:text-blue-600 transition-colors mb-1.5">
                    {category.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {category.subtitle}
                  </p>
                </div>

                {/* Technology Badges inside Card */}
                <div className="flex flex-wrap gap-2.5 mb-6 relative z-10">
                  {category.technologies.map((tech) => {
                    const TechIconComponent = tech.icon;
                    return (
                      <div
                        key={tech.name}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-[rgba(47,107,255,0.12)] text-slate-800 font-bold text-xs group-hover:border-blue-600/30 group-hover:bg-white transition-all duration-300 shadow-sm"
                      >
                        {typeof TechIconComponent === 'function' ? (
                          <TechIconComponent size={15} />
                        ) : (
                          <Sparkles size={15} className="text-blue-600" />
                        )}
                        <span>{tech.name}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Description */}
                <p className="text-sm text-slate-500 leading-relaxed relative z-10 mb-6 font-normal">
                  {category.description}
                </p>

                {/* Footer Shimmer Indicator */}
                <div className="pt-4 border-t border-[rgba(47,107,255,0.08)] flex items-center justify-between relative z-10">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 group-hover:text-blue-600 transition-colors">
                    Explore Stack
                  </span>
                  <div className="w-2 h-2 rounded-full bg-blue-600 opacity-30 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
