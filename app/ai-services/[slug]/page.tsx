import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronRight, Settings, LineChart, Zap, Cloud, Bot, Link as LinkIcon, Users, Brain, Code, RefreshCw, Shield, ClipboardList, Target, Layers, ShieldAlert, Sliders, Image as ImageIcon, Database, Search, Map, Monitor, Network, ThumbsUp, Minimize, Terminal, Server, Smartphone, Heart, Mic, Eye, UserCheck, FileText, TrendingUp, Folder, Tag, Globe, ShieldCheck, Lock, FileSearch, Video, Activity, SplitSquareHorizontal, Sparkle, Cpu, ChartSpline, Boxes, CloudCog, Bug } from 'lucide-react';
import { AI_SERVICES } from '@/data/ai-services';
import ContactSection from '@/components/sections/ContactSection';
import FAQ from '@/components/sections/FAQ';
import ProcessAccordion from '@/components/sections/ProcessAccordion';
import AiSolutionsSection from '@/components/services/AiSolutionsSection';
import AiCustomSolutions from '@/components/services/AiCustomSolutions';
import ParticleNetwork from '@/components/ui/ParticleNetwork';

const iconMap: Record<string, any> = {
  Settings, LineChart, Zap, Cloud, Bot, Link: LinkIcon, Users, Brain, Code, RefreshCw, Shield, ClipboardList, Target, Layers, ShieldAlert, Sliders, Image: ImageIcon, Database, Search, Map, Monitor, Network, ThumbsUp, Minimize, Terminal, Server, Smartphone, Heart, Mic, Eye, UserCheck, FileText, TrendingUp, Folder, Tag, Globe, ShieldCheck, Lock, FileSearch, Video, Activity, SplitSquareHorizontal, Sparkle, Cpu
};

const slugToImageMap: Record<string, string> = {
  "ai-development": "/images/ai_hero_graphic.jpg",
  "ai-agent-development": "/images/ai_robot_graphic.jpg",
  "ai-integration": "/images/ai_integration.jpg",
  "ai-strategy-consulting": "/images/business_idea_illustration.png",
  "generative-ai": "/images/ai_neural_face.jpg",
  "machine-learning": "/images/ai_hero_graphic.jpg",
  "nlp-services": "/images/ai_neural_face.jpg",
  "computer-vision": "/images/ai_robot_isolated.jpg",
  "predictive-analytics": "/images/cloud_enterprise_architecture.png",
  "data-engineering": "/images/cloud_enterprise_architecture.png",
  "ai-copilots": "/images/ai_robot_graphic.jpg",
  "audio-speech-ai": "/images/ai_neural_face.jpg",
  "ai-search-engines": "/images/ai_integration.jpg",
  "edge-ai": "/images/ai_robot_isolated.jpg",
};

const getLocalTechIcon = (tech: string) => {
  const t = tech.toLowerCase();
  if (t.includes('prometheus')) return Activity;
  if (t.includes('grafana')) return ChartSpline;
  if (t.includes('kubernetes')) return Boxes;
  if (t.includes('cloudwatch')) return CloudCog;
  if (t.includes('datadog')) return Bug;
  if (t.includes('docker') || t.includes('container') || t.includes('kubeflow')) return Boxes;
  if (t.includes('aws') || t.includes('azure') || t.includes('gcp') || t.includes('google cloud') || t.includes('cloud') || t.includes('sagemaker')) return Cloud;
  if (t.includes('database') || t.includes('data') || t.includes('sql') || t.includes('mongo') || t.includes('postgres') || t.includes('snowflake') || t.includes('databricks') || t.includes('redshift') || t.includes('vector') || t.includes('pinecone') || t.includes('milvus') || t.includes('elastic')) return Database;
  if (t.includes('python') || t.includes('node') || t.includes('java') || t.includes('react') || t.includes('next') || t.includes('javascript') || t.includes('typescript') || t.includes('tailwind') || t.includes('graphql') || t.includes('api') || t.includes('grpc') || t.includes('mcp') || t.includes('c++') || t.includes('vercel')) return Code;
  if (t.includes('tensorflow') || t.includes('pytorch') || t.includes('sklearn') || t.includes('xgboost') || t.includes('machine learning') || t.includes('ml') || t.includes('model') || t.includes('reinforcement') || t.includes('learning') || t.includes('onnx') || t.includes('cuda') || t.includes('gpu') || t.includes('neural') || t.includes('transformer') || t.includes('bert') || t.includes('llama') || t.includes('mistral') || t.includes('gpt') || t.includes('gemini') || t.includes('openai') || t.includes('anthropic') || t.includes('hugging') || t.includes('langchain') || t.includes('llamaindex') || t.includes('autogpt') || t.includes('langgraph') || t.includes('stable diffusion') || t.includes('clip') || t.includes('deep speed') || t.includes('deepspeed')) return Brain;
  if (t.includes('security') || t.includes('compliance') || t.includes('oauth') || t.includes('risk') || t.includes('shield')) return Shield;
  if (t.includes('analytic') || t.includes('dashboard') || t.includes('monitor') || t.includes('metrics') || t.includes('tableau') || t.includes('powerbi') || t.includes('prophet') || t.includes('forecast') || t.includes('cost') || t.includes('roi')) return ChartSpline;
  if (t.includes('server') || t.includes('kafka') || t.includes('airflow') || t.includes('spark') || t.includes('mulesoft') || t.includes('step functions') || t.includes('pipeline') || t.includes('terraform') || t.includes('mlflow')) return Server;
  if (t.includes('process') || t.includes('automation') || t.includes('workflow') || t.includes('uipath') || t.includes('zapier') || t.includes('scrum') || t.includes('agile')) return RefreshCw;
  if (t.includes('network') || t.includes('integration') || t.includes('mcp') || t.includes('connect')) return Network;
  if (t.includes('mobile') || t.includes('android') || t.includes('ios') || t.includes('app') || t.includes('electron')) return Smartphone;
  if (t.includes('team') || t.includes('recruiting') || t.includes('augmentation')) return Users;
  return Settings;
};

// generateStaticParams removed to prevent development mode caching issues with dynamically added services.

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const service = AI_SERVICES.find((s) => s.slug === resolvedParams.slug);
  if (!service) return {};

  return {
    title: `${service.title} Services | Techomax Solution`,
    description: service.heroDescription,
  };
}

export default async function AiServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  console.log("Checking for service slug:", resolvedParams.slug); // Force recompile to pick up new data
  const service = AI_SERVICES.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  const isAdaptive = service.slug === 'adaptive-ai';

  return (
    <div className="pt-[80px] lg:pt-[118px]">
      {/* Hero Section */}
      <section className="bg-[#040B16] pt-14 pb-16 lg:pt-24 lg:pb-28 px-4 sm:px-6 lg:px-12 relative overflow-hidden flex items-center min-h-[520px] xl:min-h-[640px]">
        {/* Deep Space Background with Stars */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-900/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px]"></div>
        </div>

        {/* Connecting Particle Network Background */}
        <ParticleNetwork />

        <div className="max-w-[1400px] w-full mx-auto relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Hero Content */}
          <div className="lg:col-span-12 pt-4 lg:pt-6 max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* Breadcrumbs */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 text-sm md:text-base font-medium mb-8 bg-slate-900/50 border border-slate-700/50 backdrop-blur-md px-5 py-2 rounded-full shadow-lg max-w-full">
              <Link href="/" className="text-cyan-400 hover:text-cyan-300 hover:underline underline-offset-4 transition-all">Home</Link>
              <span className="text-slate-500">/</span>
              <Link href="/ai-services" className="text-cyan-400 hover:text-cyan-300 hover:underline underline-offset-4 transition-all">AI Services</Link>
              <span className="text-slate-500">/</span>
              <span className="text-white drop-shadow-md">{service.title}</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
              {service.title} {service.title.toLowerCase().includes('services') ? '' : 'Services'}
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-lg lg:text-xl max-w-2xl leading-relaxed mb-12">
              {service.heroDescription}
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mt-4">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">15+</div>
                <div className="text-sm md:text-base text-slate-300 font-medium">Years Of Experience</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">300+</div>
                <div className="text-sm md:text-base text-slate-300 font-medium">AI Developers</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">97%</div>
                <div className="text-sm md:text-base text-slate-300 font-medium">Success Ratio</div>
              </div>
            </div>
          </div>

          {/* Right Content removed per user request */}
        </div>
      </section>

      {/* Detailed AI Capabilities Section */}
      <AiSolutionsSection
        sectionTitle={`Get Our Customized ${service.title}`}
        introduction={`We offer highly customizable and technically robust ${service.title.toLowerCase()} tailored to your business objectives and technical environment.`}
        imageSrc="/images/ai_cube.jpg"
        capabilities={service.features}
        iconMap={iconMap}
      />

      {/* Dark Card AI Custom Solutions Section */}
      <AiCustomSolutions 
        imageSrc="/1565128469489.jpg"
      />

      {/* Process Accordion */}
      <ProcessAccordion
        title={`Our Approach to Build ${service.title} Solutions`}
        steps={[
          { title: "1. Discovery & Strategy", description: `We begin by analyzing your current infrastructure, identifying bottlenecks, and defining a clear roadmap for how ${service.title} will drive measurable ROI for your business.` },
          { title: "2. Data Preparation & Architecture", description: "Our engineering team architects a secure, scalable foundation, ensuring your data is clean, compliant, and perfectly structured for advanced AI modeling." },
          { title: "3. Model Development & Integration", description: "We develop, fine-tune, and rigorously test custom algorithms, seamlessly integrating them into your existing enterprise software via robust APIs." },
          { title: "4. Deployment & Continuous Optimization", description: "Post-launch, we provide continuous monitoring, performance tuning, and model retraining to ensure your AI solutions adapt to new data and scale flawlessly." }
        ]}
      />

      {/* Tech Stack */}
      <section className="py-24 bg-[#0f172a] px-6 lg:px-12 border-y border-white/5 relative overflow-hidden">
        {/* Subtle background glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

        <div className="max-w-[1400px] mx-auto text-center mb-16 relative z-10">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-900/40 border border-blue-500/20 text-blue-400 font-bold text-sm tracking-wide mb-6">
            CORE TECHNOLOGIES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-wide" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
            Tech Stack to Develop {service.title} Solutions
          </h2>
        </div>
        <div className="max-w-[1200px] mx-auto flex overflow-x-auto gap-4 lg:gap-6 relative z-10 pb-8 px-4 snap-x snap-mandatory" style={{ scrollbarWidth: 'thin', scrollbarColor: '#334155 transparent' }}>
          {service.technologies.map((tech, i) => (
            <div key={i} className="w-[170px] sm:w-[200px] lg:w-[240px] shrink-0 snap-center group bg-[#0f172a]/80 backdrop-blur-sm border border-slate-800 p-5 sm:p-6 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-blue-500/50 hover:bg-[#1e293b] hover:-translate-y-1 transition-all duration-300 shadow-lg cursor-default relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {(() => {
                const LocalIcon = getLocalTechIcon(tech);
                return (
                  <div className="w-14 h-14 rounded-xl bg-white text-[#123B8F] flex items-center justify-center border border-slate-200 group-hover:border-blue-400 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all duration-300 z-10 shrink-0">
                    <LocalIcon size={32} strokeWidth={1.8} className="group-hover:scale-110 transition-transform duration-300" />
                  </div>
                );
              })()}
              <span className="text-slate-300 group-hover:text-white font-bold text-sm tracking-wide text-center z-10 transition-colors">{tech}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white px-6 lg:px-12 border-b border-slate-100">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif text-slate-900 max-w-2xl leading-tight" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
              {isAdaptive
                ? `Hiring Our ${service.title} Services can be a Game-Changing Move for You`
                : "We're the Best Fit for Your Needs. Know Why We're Different."}
            </h2>
          </div>
          {service.benefits.length > 4 ? (
            <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory" style={{ scrollbarWidth: 'thin' }}>
              {service.benefits.map((benefit, i) => {
                const bgColors = ["bg-blue-50", "bg-yellow-50", "bg-teal-50", "bg-pink-50"];
                const textColors = ["text-blue-500", "text-yellow-500", "text-teal-500", "text-pink-500"];

                return (
                  <div key={i} className={`w-[260px] sm:w-[280px] lg:w-[320px] shrink-0 snap-start ${bgColors[i % bgColors.length]} p-6 sm:p-8 border-l-[3px] border-l-transparent transition-colors`}>
                    <div className={`mb-6 ${textColors[i % textColors.length]}`}>
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3">{benefit.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.benefits.map((benefit, i) => {
                const bgColors = ["bg-blue-50", "bg-yellow-50", "bg-teal-50", "bg-pink-50"];
                const textColors = ["text-blue-500", "text-yellow-500", "text-teal-500", "text-pink-500"];

                return (
                  <div key={i} className={`${bgColors[i % bgColors.length]} p-8 border-l-[3px] border-l-transparent hover:border-l-${textColors[i % textColors.length].split('-')[1]}-500 transition-colors`}>
                    <div className={`mb-6 ${textColors[i % textColors.length]}`}>
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3">{benefit.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>



      {/* Use Cases Section */}
      <section className="py-24 bg-[#0f172a] px-6 lg:px-12 border-t border-white/5 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-[1400px] mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif text-white mb-4" style={{ fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
              Real-World Applications
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Discover how our {service.title} solutions are actively transforming enterprise operations and driving measurable growth.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {service.useCases?.map((useCase, idx) => (
              <div key={idx} className="bg-[#0a1220] border border-blue-900/30 p-6 sm:p-10 hover:border-blue-500/50 hover:bg-[#0c1a30] transition-all duration-300 group rounded-xl relative overflow-hidden shadow-lg">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex flex-col sm:flex-row items-start gap-6">
                  <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 border border-blue-500/20 group-hover:scale-110 transition-transform">
                    <Target className="text-blue-400" size={26} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
                      {useCase.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">
                      {useCase.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <ContactSection />
    </div>
  );
}
