"use client";

import React, { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Next.js Application Error:", error);

    const msg = error?.message || "";
    const isChunkMismatch =
      error?.name === "ChunkLoadError" ||
      msg.includes("Loading chunk") ||
      msg.includes("Failed to fetch dynamically imported module") ||
      msg.includes("__webpack_modules__") ||
      msg.includes("is not a function");

    if (isChunkMismatch && typeof window !== "undefined") {
      const reloadKey = "techomax_chunk_recovery";
      if (!sessionStorage.getItem(reloadKey)) {
        sessionStorage.setItem(reloadKey, "1");
        window.location.reload();
        return;
      }
    }
  }, [error]);

  const handleRetry = () => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("techomax_chunk_recovery");
    }
    const msg = error?.message || "";
    if (
      error?.name === "ChunkLoadError" ||
      msg.includes("Loading chunk") ||
      msg.includes("__webpack_modules__") ||
      msg.includes("is not a function")
    ) {
      window.location.reload();
      return;
    }
    reset();
  };

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-20 text-center max-w-2xl mx-auto">
      <div className="w-16 h-16 rounded-3xl bg-red-50 text-red-500 flex items-center justify-center mb-6 shadow-sm border border-red-100">
        <AlertTriangle size={32} />
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold font-heading text-slate-800 mb-4">
        Something went wrong
      </h1>

      <p className="text-slate-500 text-base sm:text-lg mb-8 leading-relaxed">
        An unexpected error occurred while loading this page. Our engineering team
        has been notified.
      </p>

      <button
        onClick={handleRetry}
        className="btn-primary-luxury inline-flex items-center gap-2 py-3.5 px-8 rounded-2xl"
      >
        <RefreshCw size={18} />
        <span>Try Again</span>
      </button>
    </div>
  );
}
