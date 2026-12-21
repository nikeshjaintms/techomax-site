import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronRight, Users, Brain, Code, Shield, Network, Target, Sparkles, Cpu, Bot, Search, Briefcase, Zap, Map, FileText, Database, ShieldCheck, PieChart, Activity, Building, UserCheck } from 'lucide-react';
import ContactSection from '@/components/sections/ContactSection';
import FAQ from '@/components/sections/FAQ';
import AiSolutionsSection from '@/components/services/AiSolutionsSection';

export const metadata: Metadata = {
  title: "AI Staffing Agency | Hire Top AI Engineers & Talent | Techomax Solution",
  description: "Scale your AI initiatives with our elite AI staffing services. Hire top 1% AI engineers, Machine Learning experts, and Data Scientists for your enterprise.",
};

const ROLES = [
  { title: "Machine Learning Engineers", icon: Brain, desc: "Experts in building, deploying, and maintaining highly scalable ML models." },
  { title: "Data Scientists", icon: Database, desc: "Extracting actionable insights from massive datasets using advanced analytics." },
  { title: "Generative AI Developers", icon: Sparkles, desc: "Building fine-tuned LLMs and generative text/image/video pipelines." },
  { title: "AI Prompt Engineers", icon: FileText, desc: "Optimizing inputs to get the most accurate and creative outputs from LLMs." },
  { title: "Computer Vision Engineers", icon: Eye, desc: "Developing models that interpret and process visual information from the real world." },
  { title: "NLP Specialists", icon: MessageSquare, desc: "Building sentiment analysis, chatbots, and language understanding systems." },
  { title: "MLOps Engineers", icon: Settings, desc: "Ensuring smooth deployment, monitoring, and scaling of machine learning pipelines." },
  { title: "AI Product Managers", icon: Briefcase, desc: "Bridging the gap between technical AI execution and business objectives." }
];

// Reusable icons since Eye, MessageSquare, Settings weren't imported above but we need them
import { Eye, MessageSquare, Settings } from 'lucide-react';

export default function AiStaffingPage() {
  return (
    <div className="pt-[80px] lg:pt-[118px]">
      
      {/* Hero Section */}
      <section className="bg-[#0c1e33] section-spacing px-6 lg:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-600/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-[1200px] mx-auto relative z-10 text-center">
          <span className="inline-block py-1.5 px-4 rounded-full bg-blue-500/20 text-blue-400 font-bold text-sm tracking-wide mb-6 border border-blue-500/30">
            Top 1% AI Talent Network
          </span>
          <h1 className="text-4xl lg:text-7xl font-black text-white font-heading mb-6 leading-tight max-w-4xl mx-auto">
            Scale Your Future With Elite <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300">AI Engineers</span>
          </h1>
          <p className="text-lg lg:text-xl text-white/80 leading-relaxed mb-10 max-w-3xl mx-auto">
            Accelerate your digital transformation by hiring pre-vetted Machine Learning experts, Data Scientists, and AI Developers from our global talent pool.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 hover:scale-105 transition-all shadow-[0_10px_30px_rgba(37,99,235,0.3)] flex items-center gap-2">
              Hire AI Talent Now <ArrowRight size={18} />
            </Link>
            <Link href="#hiring-models" className="px-8 py-4 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 backdrop-blur-md transition-all flex items-center gap-2">
              View Hiring Models
            </Link>
          </div>
        </div>

        {/* Trust Stats */}
        <div className="max-w-[1000px] mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
           <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center">
             <div className="text-3xl font-black text-white mb-1">200+</div>
             <div className="text-sm text-blue-300">AI Experts</div>
           </div>
           <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center">
             <div className="text-3xl font-black text-white mb-1">15+</div>
             <div className="text-sm text-blue-300">Years Experience</div>
           </div>
           <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center">
             <div className="text-3xl font-black text-white mb-1">98%</div>
             <div className="text-sm text-blue-300">Client Retention</div>
           </div>
           <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center">
             <div className="text-3xl font-black text-white mb-1">24h</div>
             <div className="text-sm text-blue-300">Fast Onboarding</div>
           </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-spacing bg-white px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-black text-slate-900 font-heading mb-6">Comprehensive AI Staffing Services</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Whether you need a single machine learning engineer or an entire AI product squad, we provide flexible, scalable talent solutions tailored to your enterprise goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-xl hover:border-blue-300 transition-all duration-300 group">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <UserCheck size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Individual Augmentation</h3>
              <p className="text-slate-600 leading-relaxed">
                Seamlessly integrate highly specialized AI professionals into your existing team to fill specific skill gaps instantly.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-xl hover:border-blue-300 transition-all duration-300 group">
              <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Dedicated AI Teams</h3>
              <p className="text-slate-600 leading-relaxed">
                Hire complete, managed pods consisting of data scientists, ML engineers, and MLOps specialists dedicated solely to your project.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-xl hover:border-blue-300 transition-all duration-300 group">
              <div className="w-14 h-14 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Briefcase size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Project-Based Delivery</h3>
              <p className="text-slate-600 leading-relaxed">
                Outsource your entire AI initiative from conception to deployment with a fixed-bid or milestone-based delivery model.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Professionals Grid */}
      <AiSolutionsSection 
        sectionTitle="AI Roles We Provide"
        introduction="Access a diverse spectrum of AI specialists vetted for both technical excellence and cultural fit."
        imageSrc="/images/ai_neural_face.jpg"
        capabilities={ROLES.map(role => ({ title: role.title, description: role.desc, icon: role.icon }))}
      />

      {/* Hiring Models */}
      <section id="hiring-models" className="section-spacing bg-[#0c1e33] px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="text-3xl lg:text-5xl font-black text-white font-heading mb-6">Flexible Hiring Models</h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto mb-16">
            Choose an engagement model that aligns perfectly with your budget, timeline, and control requirements.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Hourly */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm flex flex-col h-full hover:border-blue-400 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-2">Hourly Rate</h3>
              <p className="text-blue-300 font-medium mb-6">Pay as you go</p>
              <div className="flex-1 text-left">
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-slate-300"><CheckCircle2 className="text-blue-400 shrink-0" size={20} /> Ideal for undefined scope</li>
                  <li className="flex items-start gap-3 text-slate-300"><CheckCircle2 className="text-blue-400 shrink-0" size={20} /> Flexible hours and tasks</li>
                  <li className="flex items-start gap-3 text-slate-300"><CheckCircle2 className="text-blue-400 shrink-0" size={20} /> Scale up/down instantly</li>
                </ul>
              </div>
              <Link href="/contact" className="w-full py-3 rounded-lg border border-white/20 text-white font-bold hover:bg-white hover:text-[#0c1e33] transition-all">Select Model</Link>
            </div>

            {/* Monthly */}
            <div className="bg-gradient-to-b from-blue-600 to-blue-800 border border-blue-400 rounded-3xl p-8 shadow-2xl flex flex-col h-full transform md:-translate-y-4">
              <div className="bg-white text-blue-900 text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full self-start mb-4">Most Popular</div>
              <h3 className="text-2xl font-bold text-white mb-2">Full-Time Dedicated</h3>
              <p className="text-blue-200 font-medium mb-6">Monthly Retainer</p>
              <div className="flex-1 text-left">
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-white"><CheckCircle2 className="text-blue-300 shrink-0" size={20} /> 160 hours/month guaranteed</li>
                  <li className="flex items-start gap-3 text-white"><CheckCircle2 className="text-blue-300 shrink-0" size={20} /> Direct communication</li>
                  <li className="flex items-start gap-3 text-white"><CheckCircle2 className="text-blue-300 shrink-0" size={20} /> Highest cost efficiency</li>
                  <li className="flex items-start gap-3 text-white"><CheckCircle2 className="text-blue-300 shrink-0" size={20} /> Acts as your in-house employee</li>
                </ul>
              </div>
              <Link href="/contact" className="w-full py-3 rounded-lg bg-white text-blue-900 font-bold hover:bg-blue-50 transition-all">Select Model</Link>
            </div>

            {/* Fixed */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm flex flex-col h-full hover:border-blue-400 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-2">Fixed Price</h3>
              <p className="text-blue-300 font-medium mb-6">Milestone based</p>
              <div className="flex-1 text-left">
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3 text-slate-300"><CheckCircle2 className="text-blue-400 shrink-0" size={20} /> Ideal for strict budgets</li>
                  <li className="flex items-start gap-3 text-slate-300"><CheckCircle2 className="text-blue-400 shrink-0" size={20} /> Clear deliverables required</li>
                  <li className="flex items-start gap-3 text-slate-300"><CheckCircle2 className="text-blue-400 shrink-0" size={20} /> Zero financial risk</li>
                </ul>
              </div>
              <Link href="/contact" className="w-full py-3 rounded-lg border border-white/20 text-white font-bold hover:bg-white hover:text-[#0c1e33] transition-all">Select Model</Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Techomax Advantage */}
      <section className="section-spacing bg-white px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 font-heading mb-6">Why Hire AI Developers From Us?</h2>
            <p className="text-lg text-slate-600 mb-8">
              We don't just supply resumes; we supply results. Our rigorous vetting process ensures you only interview candidates who are technically flawless and culturally aligned.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <ShieldCheck className="text-blue-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Pre-Vetted Talent</h4>
                  <p className="text-slate-600">Every engineer passes algorithmic tests, live coding sessions, and deep architectural interviews.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <Zap className="text-blue-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Fast Onboarding</h4>
                  <p className="text-slate-600">Skip the 3-month hiring cycle. Have an expert integrated into your Slack and Jira within 48 hours.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <Map className="text-blue-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Timezone Aligned</h4>
                  <p className="text-slate-600">We provide resources that overlap with your core working hours for seamless synchronous communication.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-lg">
             <h3 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">Our Hiring Process</h3>
             
             <div className="relative pl-8 border-l-2 border-blue-200 space-y-8">
                <div className="relative">
                  <div className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-blue-600 border-4 border-slate-50" />
                  <h4 className="text-lg font-bold text-slate-900">1. Requirement Analysis</h4>
                  <p className="text-slate-600 text-sm mt-1">We understand your tech stack, goals, and team culture.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-blue-600 border-4 border-slate-50" />
                  <h4 className="text-lg font-bold text-slate-900">2. Profile Shortlisting</h4>
                  <p className="text-slate-600 text-sm mt-1">We share 2-3 pre-vetted resumes within 24 hours.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-blue-600 border-4 border-slate-50" />
                  <h4 className="text-lg font-bold text-slate-900">3. Client Interview</h4>
                  <p className="text-slate-600 text-sm mt-1">You interview the candidates and test them directly.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-blue-600 border-4 border-slate-50" />
                  <h4 className="text-lg font-bold text-slate-900">4. Onboarding</h4>
                  <p className="text-slate-600 text-sm mt-1">Paperwork signed, NDA active, and work begins immediately.</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Horizontal */}
      <section className="section-spacing-sm bg-slate-900 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="text-2xl font-black text-white font-heading shrink-0">AI Tech Expertise</h2>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 lg:gap-4">
            {["Python", "TensorFlow", "PyTorch", "OpenAI", "LangChain", "AWS SageMaker", "HuggingFace", "VectorDBs"].map((tech, i) => (
              <span key={i} className="px-5 py-2 rounded-full border border-slate-700 bg-slate-800 text-slate-300 text-sm font-semibold">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <ContactSection />
    </div>
  );
}
