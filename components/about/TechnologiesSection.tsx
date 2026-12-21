"use client";
import { motion } from 'motion/react';
import { Cpu, Layers, Server, Database, Cloud, Terminal, Container, Figma, Smartphone, Code } from 'lucide-react';

const techStack = [
  { name: "React", category: "Frontend Framework", icon: Code, desc: "Component architecture & Virtual DOM" },
  { name: "Next.js", category: "Fullstack React", icon: Layers, desc: "Server-side rendering & Edge API routes" },
  { name: "Node.js", category: "Backend Runtime", icon: Server, desc: "Asynchronous high-throughput microservices" },
  { name: "Laravel", category: "PHP Enterprise", icon: Terminal, desc: "Robust MVC architecture & relational ORM" },
  { name: "MongoDB", category: "NoSQL Database", icon: Database, desc: "High-scale document store & aggregation" },
  { name: "AWS Cloud", category: "Infrastructure", icon: Cloud, desc: "Serverless Lambda, ECS, S3 & CloudFront" },
  { name: "Python", category: "AI & Data Science", icon: Cpu, desc: "PyTorch, TensorFlow & LLM fine-tuning" },
  { name: "Docker", category: "Containerization", icon: Container, desc: "Isolated microservice container orchestration" },
  { name: "Figma", category: "Product Design", icon: Figma, desc: "Design systems & interactive prototyping" },
  { name: "Flutter", category: "Cross-Platform", icon: Smartphone, desc: "High-performance native mobile apps" }
];

export default function TechnologiesSection() {
  return (
    <section className="section-spacing px-6 lg:px-12 relative bg-slate-50 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-[1320px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="section-subtitle justify-center">
            <Cpu size={16} />
            <span>Tech Ecosystem</span>
          </div>
          <h2 className="section-title">
            Cutting-Edge <span className="text-blue-600">Technology Stack</span>
          </h2>
          <p className="mt-4 text-lg text-[#6B7280]">
            We leverage industry-standard frameworks, cloud infrastructure, and modern languages to build secure, scalable software products.
          </p>
        </div>

        {/* Tech Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {techStack.map((tech, idx) => {
            const Icon = tech.icon;

            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group glass-card p-6 rounded-[24px] border border-[rgba(41,98,255,0.08)] transition-all duration-400 hover:-translate-y-2 hover:border-blue-600/40 hover:shadow-[0_20px_40px_rgba(41,98,255,0.15)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-[18px] bg-blue-600/10 border border-blue-600/15 flex items-center justify-center text-blue-600 mb-5 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-xl font-bold text-[#111827] font-heading group-hover:text-blue-600 transition-colors">
                    {tech.name}
                  </h3>

                  <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
                    {tech.category}
                  </p>

                  <p className="text-xs text-[#6B7280] leading-relaxed font-normal">
                    {tech.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[rgba(41,98,255,0.06)] flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#6B7280] group-hover:text-blue-600 transition-colors">Enterprise Ready</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
