import { motion } from 'motion/react';
import { ArrowUpRight, Code, Smartphone, Cloud, PenTool } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[110vh] sm:min-h-[130vh] w-full flex flex-col items-center justify-start overflow-hidden bg-tech-bg">
      
      {/* Background Video Container */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-100"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260603_132049_036591b8-6e92-4760-b94c-a7ea6eef315c.mp4"
        />
        {/* Soft Blue Tint & Gradient Mask */}
        <div className="absolute inset-0 bg-tech-blue/10 mix-blend-color"></div>
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-tech-bg to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-tech-bg to-transparent"></div>
      </div>

      {/* Hero Content Alignment */}
      <div className="max-w-7xl w-full mx-auto px-6 md:px-16 lg:px-20 relative z-10 flex flex-col items-start pt-[25vh] sm:pt-[30vh]">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white text-sm font-semibold mb-6 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-tech-cyan animate-pulse"></span>
          Trusted Software Development Company Since 2018
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 15 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-sans text-[52px] sm:text-[64px] lg:text-[80px] leading-[1.05] font-bold tracking-tight text-white drop-shadow-lg"
        >
          Building <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-cyan to-white drop-shadow-md">
            Future-Ready
          </span> <br />
          Digital Experiences.
        </motion.h1>

        {/* Prompt Bar / Search Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 w-full max-w-md"
        >
          <div className="bg-white/90 backdrop-blur-xl border border-white/50 p-2 pl-6 rounded-full shadow-2xl flex items-center">
            <div className="w-2 h-2 rounded-full bg-tech-blue animate-pulse mr-3"></div>
            <input 
              type="text" 
              placeholder="What would you like to build today?" 
              className="flex-1 bg-transparent border-none outline-none text-tech-navy font-medium text-[15px] placeholder:text-tech-navy/50"
            />
            <button className="w-10 h-10 rounded-full bg-tech-blue text-white flex items-center justify-center hover:bg-tech-navy transition-colors ml-2 shadow-md shrink-0">
              <ArrowUpRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Glass Cards scattered across the viewport */}
      <GlassCard 
        icon={<Code size={18} className="text-tech-blue" />} 
        text="Website Development" 
        className="top-[20%] right-[5%] md:right-[15%]" 
        delay={0.2} 
      />
      <GlassCard 
        icon={<Smartphone size={18} className="text-tech-cyan" />} 
        text="Mobile Apps" 
        className="top-[45%] right-[2%] md:right-[5%]" 
        delay={0.4} 
      />
      <GlassCard 
        icon={<Cloud size={18} className="text-tech-blue" />} 
        text="Cloud Solutions" 
        className="bottom-[20%] right-[10%] md:right-[20%]" 
        delay={0.6} 
      />
      <GlassCard 
        icon={<PenTool size={18} className="text-tech-cyan" />} 
        text="UI/UX Design" 
        className="bottom-[30%] left-[5%] md:left-[10%]" 
        delay={0.8} 
      />
    </section>
  );
}

function GlassCard({ icon, text, className, delay }: { icon: React.ReactNode, text: string, className: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -15, 0] }}
      transition={{ 
        opacity: { duration: 0.5, delay },
        scale: { duration: 0.5, delay },
        y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: delay * 2 }
      }}
      className={`absolute ${className} hidden md:flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl z-20`}
    >
      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
        {icon}
      </div>
      <span className="font-semibold text-white drop-shadow-md text-[14px] whitespace-nowrap">{text}</span>
    </motion.div>
  );
}
