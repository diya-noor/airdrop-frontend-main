"use client";

import React, { useState } from "react";
import { ProjectHeatmapSection } from "./project-heatmap-section";
import { ContributorSection } from "./contributor-section";
import { MindshareStats } from "./mindshare-stats";

export type TimeFrame = "1d" | "7d" | "30d" | "all-time";

export default function MindshareVisualization() {
  const [timeframe, setTimeframe] = useState<TimeFrame>("7d");

  return (
    <div className="w-full space-y-8">
      {/* Project View Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg font-bold">📊</span>
          </div>
          <h2 className="text-2xl font-bold text-white">Project View</h2>
        </div>

        <MindshareStats timeframe={timeframe} onTimeframeChange={setTimeframe} />
        <ProjectHeatmapSection timeframe={timeframe} />
      </section>

      {/* Contributor View Section */}
      <section className="mt-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg font-bold">👥</span>
          </div>
          <h2 className="text-2xl font-bold text-white">Contributor View</h2>
        </div>

        <ContributorSection timeframe={timeframe} />
      </section>
    </div>
  );
}
