"use client";
import Image from "next/image";
import { UserRound, ArrowRight, Award, Users, Rocket, Globe } from 'lucide-react';

export default function LeadershipSection() {
  return (
    <section className="section-spacing-sm bg-white font-sans overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
        
        {/* Top: Wide Image */}
        <div
          className="relative w-full rounded-[32px] overflow-hidden shadow-xl border border-[rgba(18,59,143,0.1)] flex justify-center"
          style={{
            background: "linear-gradient(135deg, #D7D5D3 0%, #CFCBC6 55%, #C6C5C0 100%)",
          }}
        >
          <Image
            src="/images/ceo_image.png" 
            alt="Himanshu Prajapati - CEO" 
            width={1254}
            height={1254}
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 70vw, 520px"
            loading="lazy"
            className="h-[360px] sm:h-[440px] lg:h-[520px] w-auto max-w-full object-contain object-top sm:[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none"></div>
        </div>

        {/* Overlapping Content Card */}
        <div className="relative z-10 w-[95%] lg:w-[85%] mx-auto -mt-8 sm:-mt-10 md:-mt-12 lg:-mt-14 glass-card rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col items-center text-center">
          
          {/* Badge */}
          <div className="section-subtitle justify-center">
            <UserRound size={18} />
            <span>Message From Our CEO</span>
          </div>
          
          {/* Heading */}
          <h2 className="section-title text-blue-gradient mb-8">
            Technology
          </h2>
          
          {/* Paragraphs */}
          <div className="max-w-4xl space-y-6 text-slate-500 text-lg leading-relaxed mb-10 text-center">
            <p>
              <strong className="text-slate-800 font-bold">Himanshu Prajapati</strong> is the Founder and CEO of Techomax Solution, a leading software development company based in Bharuch, Gujarat, India.
            </p>
            <p>
              With over 15 years of experience in the IT industry, he specializes in building high-performing teams and delivering innovative web, mobile, and custom software solutions that drive business growth.
            </p>
            <p>
              Techomax Solution focuses on quality, innovation, and long-term partnerships, helping startups, SMEs, and enterprises achieve their goals through reliable technology solutions.
            </p>
          </div>
          
          {/* Signature */}
          <div className="mb-10">
            <div 
              className="text-4xl md:text-5xl text-blue-600 mb-2" 
              style={{ fontFamily: "'Caveat', 'Dancing Script', 'Brush Script MT', cursive", fontStyle: 'italic' }}
            >
              Himanshu Prajapati
            </div>
            <p className="text-slate-500 text-sm font-semibold tracking-wide uppercase">Founder &amp; CEO, Techomax Solution</p>
          </div>
          
          {/* Divider line */}
          <div className="w-full max-w-5xl h-px bg-[rgba(18,59,143,0.1)] mb-10"></div>
          
          {/* Bottom Row: CTA & Stats */}
          <div className="w-full max-w-5xl grid grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* CTA Button */}
            <a 
              href="#contact" 
              className="col-span-2 lg:col-span-1 btn-primary-luxury w-full h-full min-h-[100px] flex flex-col justify-center"
            >
              <div className="flex flex-row items-center justify-center gap-2 font-bold text-lg">
                Let&apos;s Connect <ArrowRight size={20} />
              </div>
            </a>
            
            {/* Stat 1 */}
            <div className="flex flex-col items-center justify-center p-4 md:p-6 bg-slate-50 border border-[rgba(18,59,143,0.08)] rounded-2xl text-center hover:bg-white hover:border-blue-600/30 hover:shadow-md transition-all group">
              <Award className="text-blue-600 mb-3 group-hover:scale-110 transition-transform" size={28} />
              <h4 className="text-2xl font-bold text-slate-800 mb-1 font-heading">15+</h4>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Years of Exp.</p>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center justify-center p-4 md:p-6 bg-slate-50 border border-[rgba(18,59,143,0.08)] rounded-2xl text-center hover:bg-white hover:border-blue-600/30 hover:shadow-md transition-all group">
              <Users className="text-blue-600 mb-3 group-hover:scale-110 transition-transform" size={28} />
              <h4 className="text-2xl font-bold text-slate-800 mb-1 font-heading">250+</h4>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Happy Clients</p>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center justify-center p-4 md:p-6 bg-slate-50 border border-[rgba(18,59,143,0.08)] rounded-2xl text-center hover:bg-white hover:border-blue-600/30 hover:shadow-md transition-all group">
              <Rocket className="text-blue-600 mb-3 group-hover:scale-110 transition-transform" size={28} />
              <h4 className="text-2xl font-bold text-slate-800 mb-1 font-heading">500+</h4>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Projects</p>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center justify-center p-4 md:p-6 bg-slate-50 border border-[rgba(18,59,143,0.08)] rounded-2xl text-center hover:bg-white hover:border-blue-600/30 hover:shadow-md transition-all group">
              <Globe className="text-blue-600 mb-3 group-hover:scale-110 transition-transform" size={28} />
              <h4 className="text-2xl font-bold text-slate-800 mb-1 font-heading">10+</h4>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Countries</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
