import React from "react";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-6 pt-32 lg:pt-40 pb-20 text-center relative overflow-hidden">
      {/* Blueprint background dot pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

      {/* Glowing background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto">
        <span className="text-sm font-bold uppercase tracking-widest text-blue-600 bg-blue-600/10 px-4 py-2 rounded-full mb-6 inline-block">
          Error 404
        </span>

        <h1 className="text-5xl sm:text-7xl font-black font-heading text-slate-800 mb-6 tracking-tight">
          Page Not Found
        </h1>

        <p className="text-slate-500 text-lg sm:text-xl mb-10 leading-relaxed font-normal">
          The enterprise page you are looking for may have been moved, renamed,
          or does not exist.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="btn-primary-luxury w-full sm:w-auto inline-flex items-center justify-center gap-2 py-4 px-8 rounded-2xl text-base"
          >
            <Home size={18} />
            <span>Return to Homepage</span>
          </Link>
          <Link
            href="/services"
            className="btn-secondary-luxury w-full sm:w-auto inline-flex items-center justify-center gap-2 py-4 px-8 rounded-2xl text-base"
          >
            <ArrowLeft size={18} />
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
