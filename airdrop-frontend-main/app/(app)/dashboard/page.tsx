"use client";

import MindshareVisualization from "@/components/dashboard/mindshare/mindshare-visualization";
import Image from "next/image";

export default function DashboardPage() {
  return (
    <div className="relative w-full container mx-auto flex flex-col items-center justify-center bg-contain bg-no-repeat bg-center gap-6 sm:gap-8 md:gap-12 px-4 md:px-0">
      <main className="container px-4 my-12 relative z-10">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            GetCULTD Mindshare UI
          </h1>
          <p className="text-sm text-white/60">
            Dashboard / Visualization Requirements - Track mindshare trends, engagement metrics, and contributor performance
          </p>
        </div>
        <MindshareVisualization />
      </main>
      {/* Background Images - Positioned at the top of the page */}
      <Image
        src="/assets/hero-eclipse-1.png"
        alt="hero eclipse 1"
        width={1024}
        height={1024}
        className="absolute top-[-70px] sm:top-[-75px] md:top-[-100px] pointer-events-none"
      />
    </div>
  );
}
