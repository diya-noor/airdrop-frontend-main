"use client";

import React, { useState } from "react";
import { TimeFrame } from "./mindshare-visualization";
import { ContributorLeaderboard } from "./contributor-leaderboard";
import { ContributorKPIs } from "./contributor-kpis";
import { TopTweetsSection } from "./top-tweets-section";

interface ContributorSectionProps {
  timeframe: TimeFrame;
}

export const ContributorSection: React.FC<ContributorSectionProps> = ({
  timeframe,
}) => {
  const [selectedProject, setSelectedProject] = useState<string>("all");

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <ContributorKPIs timeframe={timeframe} />

      {/* Leaderboard and Top Tweets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leaderboard - Takes 2 columns */}
        <div className="lg:col-span-2">
          <ContributorLeaderboard
            timeframe={timeframe}
            selectedProject={selectedProject}
            onProjectChange={setSelectedProject}
          />
        </div>

        {/* Top Tweets - Takes 1 column */}
        <div className="lg:col-span-1">
          <TopTweetsSection />
        </div>
      </div>
    </div>
  );
};
