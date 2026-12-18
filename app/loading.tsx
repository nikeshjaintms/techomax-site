import React from "react";
import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-20 max-w-[1400px] mx-auto w-full">
      <div className="w-full max-w-4xl space-y-8 text-center flex flex-col items-center">
        <Skeleton className="h-4 w-32 rounded-full" />
        <Skeleton className="h-12 sm:h-16 w-3/4 sm:w-2/3 rounded-2xl" />
        <Skeleton className="h-6 w-full max-w-xl rounded-xl" />
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full pt-8">
          <Skeleton className="h-64 rounded-3xl" />
          <Skeleton className="h-64 rounded-3xl" />
          <Skeleton className="h-64 rounded-3xl" />
        </div>
      </div>
    </div>
  );
}
