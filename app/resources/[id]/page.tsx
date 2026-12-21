import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export default function ArticleDetail() {
  return (
    <div className="flex flex-col min-h-screen pt-[100px] bg-white">
      {/* Hero */}
      <section className="section-spacing bg-slate-50 border-b border-slate-100 relative">
        <div className="max-w-[800px] mx-auto px-6 lg:px-12 relative z-10">
          <Link href="/resources" className="inline-flex items-center gap-2 text-blue-600 hover:underline font-bold text-sm mb-8">
            <ArrowLeft size={16} /> Back to Resources
          </Link>
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 font-bold text-xs uppercase tracking-widest rounded-full">
              AI & Automation
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black font-heading text-slate-800 mb-6 leading-tight">
            The Future of AI in Healthcare Diagnostics
          </h1>
          <div className="flex items-center gap-6 text-sm font-semibold text-slate-500">
            <span className="flex items-center gap-2"><Calendar size={16} /> August 15, 2026</span>
            <span className="flex items-center gap-2"><Clock size={16} /> 6 min read</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-spacing-sm px-6 lg:px-12 max-w-[800px] mx-auto w-full prose prose-lg prose-slate prose-headings:font-heading prose-headings:font-bold prose-a:text-blue-600 hover:prose-a:text-blue-700">
        <Image
          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80"
          alt="AI in Healthcare" 
          width={1200}
          height={800}
          sizes="(max-width: 800px) 100vw, 800px"
          className="w-full h-80 object-cover rounded-2xl mb-12"
        />
        <p className="lead text-xl text-slate-600 font-medium">
          How machine learning models and predictive analytics are revolutionizing patient care and early disease detection.
        </p>
        
        <h2>The Evolution of Diagnostics</h2>
        <p>
          Artificial Intelligence (AI) is no longer a futuristic concept in healthcare. It is actively transforming how medical professionals diagnose, treat, and monitor patients. By analyzing vast amounts of medical data at unprecedented speeds, AI models are identifying patterns that elude even the most experienced human eyes.
        </p>
        
        <h2>Predictive Analytics in Action</h2>
        <p>
          One of the most significant breakthroughs is the use of predictive analytics. Hospitals are now deploying algorithms that can predict patient admission rates, likelihood of readmission, and even the potential onset of chronic diseases before symptoms visibly manifest.
        </p>
        
        <blockquote>
          "The integration of AI into our diagnostic workflows has not replaced our doctors; it has given them a powerful new tool that enhances their accuracy and allows them to spend more time on direct patient care."
        </blockquote>
        
        <h2>Security and Compliance Challenges</h2>
        <p>
          While the benefits are immense, the deployment of AI in healthcare comes with stringent security requirements. Ensuring HIPAA compliance while training deep learning models on sensitive patient data requires robust encryption and federated learning techniques.
        </p>

        <div className="mt-16 p-8 bg-blue-50 rounded-2xl border border-blue-100 flex flex-col sm:flex-row items-center gap-6">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-800 mb-2 mt-0">Ready to modernize your healthcare systems?</h3>
            <p className="text-slate-600 mb-0">Discover how our engineering team builds secure, HIPAA-compliant AI solutions.</p>
          </div>
          <Link href="/contact" className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shrink-0">
            Consult an Expert
          </Link>
        </div>
      </section>
    </div>
  );
}
