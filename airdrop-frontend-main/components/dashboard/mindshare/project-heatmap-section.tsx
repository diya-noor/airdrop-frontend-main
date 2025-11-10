"use client";

import React, { useState } from "react";
import { Grid3X3, ChevronDown } from "lucide-react";
import { TimeFrame } from "./mindshare-visualization";
import { ProjectTile } from "./project-tile";

interface ProjectHeatmapSectionProps {
  timeframe?: TimeFrame;
}

type ProjectRange = "top20" | "top21-50" | "top51-100";

// Mock project data - replace with actual API
const mockProjects = [
  {
    id: "1",
    name: "MONAD",
    mindshare: 11.63,
    change7d: 2.3,
    change30d: 5.1,
    trend: "up" as const,
    color: "from-green-500 to-green-600",
  },
  {
    id: "2",
    name: "TRIA",
    mindshare: 4.41,
    change7d: -0.5,
    change30d: 1.2,
    trend: "down" as const,
    color: "from-gray-700 to-gray-800",
  },
  {
    id: "3",
    name: "THEO",
    mindshare: 4.06,
    change7d: 1.1,
    change30d: 2.3,
    trend: "up" as const,
    color: "from-green-600 to-green-700",
  },
  {
    id: "4",
    name: "POLYM...",
    mindshare: 3.86,
    change7d: -1.2,
    change30d: -2.8,
    trend: "down" as const,
    color: "from-red-600 to-red-700",
  },
  {
    id: "5",
    name: "BREVIS",
    mindshare: 3.6,
    change7d: 0.8,
    change30d: 1.5,
    trend: "up" as const,
    color: "from-green-500 to-green-600",
  },
  {
    id: "6",
    name: "VOOI",
    mindshare: 3.37,
    change7d: 0.5,
    change30d: 0.9,
    trend: "up" as const,
    color: "from-green-600 to-green-700",
  },
  {
    id: "7",
    name: "WALLC...",
    mindshare: 3.17,
    change7d: 0.3,
    change30d: 0.7,
    trend: "up" as const,
    color: "from-green-700 to-green-800",
  },
  {
    id: "8",
    name: "ALLORA",
    mindshare: 2.87,
    change7d: -0.3,
    change30d: 0.4,
    trend: "neutral" as const,
    color: "from-gray-600 to-gray-700",
  },
  {
    id: "9",
    name: "MOM...",
    mindshare: 2.22,
    change7d: -0.8,
    change30d: -1.5,
    trend: "down" as const,
    color: "from-red-500 to-red-600",
  },
  {
    id: "10",
    name: "OPEN...",
    mindshare: 1.98,
    change7d: 0.2,
    change30d: 0.5,
    trend: "up" as const,
    color: "from-green-700 to-green-800",
  },
  {
    id: "11",
    name: "KIND...",
    mindshare: 1.69,
    change7d: -0.4,
    change30d: -0.9,
    trend: "down" as const,
    color: "from-red-600 to-red-700",
  },
  {
    id: "12",
    name: "SENTIENT",
    mindshare: 4.55,
    change7d: 1.5,
    change30d: 3.2,
    trend: "up" as const,
    color: "from-green-500 to-green-600",
  },
  {
    id: "13",
    name: "BILLIONS",
    mindshare: 2.34,
    change7d: 0.6,
    change30d: 1.1,
    trend: "up" as const,
    color: "from-green-600 to-green-700",
  },
  {
    id: "14",
    name: "IRYS",
    mindshare: 1.82,
    change7d: 0.4,
    change30d: 0.8,
    trend: "up" as const,
    color: "from-green-700 to-green-800",
  },
  {
    id: "15",
    name: "SOLS...",
    mindshare: 1.24,
    change7d: -0.2,
    change30d: 0.1,
    trend: "neutral" as const,
    color: "from-gray-700 to-gray-800",
  },
  {
    id: "16",
    name: "MASK",
    mindshare: 1.72,
    change7d: -0.5,
    change30d: -1.2,
    trend: "down" as const,
    color: "from-red-600 to-red-700",
  },
  {
    id: "17",
    name: "MEGEETH",
    mindshare: 4.52,
    change7d: 2.1,
    change30d: 4.5,
    trend: "up" as const,
    color: "from-green-500 to-green-600",
  },
  {
    id: "18",
    name: "CYSIC",
    mindshare: 2.24,
    change7d: 0.3,
    change30d: 0.7,
    trend: "up" as const,
    color: "from-green-600 to-green-700",
  },
  {
    id: "19",
    name: "TALUS",
    mindshare: 1.77,
    change7d: 0.2,
    change30d: 0.4,
    trend: "up" as const,
    color: "from-green-700 to-green-800",
  },
  {
    id: "20",
    name: "OPENMIND",
    mindshare: 1.63,
    change7d: 0.1,
    change30d: 0.3,
    trend: "up" as const,
    color: "from-green-700 to-green-800",
  },
];

export const ProjectHeatmapSection: React.FC<ProjectHeatmapSectionProps> = ({
  timeframe,
}) => {
  const [selectedRange, setSelectedRange] = useState<ProjectRange>("top20");

  const rangeOptions: { value: ProjectRange; label: string }[] = [
    { value: "top20", label: "Top20" },
    { value: "top21-50", label: "Top21-Top50" },
    { value: "top51-100", label: "Top51-Top100" },
  ];

  // Filter projects based on selected range
  const getFilteredProjects = () => {
    switch (selectedRange) {
      case "top20":
        return mockProjects.slice(0, 20);
      case "top21-50":
        return mockProjects.slice(20, 50);
      case "top51-100":
        return mockProjects.slice(50, 100);
      default:
        return mockProjects.slice(0, 20);
    }
  };

  const projects = getFilteredProjects();

  // Get top gainers and losers
  const topGainers = [...mockProjects]
    .sort((a, b) => b.change7d - a.change7d)
    .slice(0, 10);

  const topLosers = [...mockProjects]
    .sort((a, b) => a.change7d - b.change7d)
    .slice(0, 10);

  return (
    <div className="space-y-4">
      {/* Header with Range Selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-green-400 text-sm font-bold">●</span>
          <div className="flex items-center gap-2 text-sm">
            {rangeOptions.map((option, idx) => (
              <React.Fragment key={option.value}>
                <button
                  onClick={() => setSelectedRange(option.value)}
                  className={`font-medium transition-colors ${
                    selectedRange === option.value
                      ? "text-white"
                      : "text-[#7F7F7F] hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
                {idx < rangeOptions.length - 1 && (
                  <span className="text-[#7F7F7F]">›</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Side by Side Layout - Tables Left, Heatmap Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Side - Tables */}
        <div className="lg:col-span-3 space-y-4">
          {/* Top Gainer Table */}
          <div className="bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent border border-white/10 rounded-xl overflow-hidden">
            <div className="p-3 border-b border-white/10">
              <h3 className="text-white text-sm font-bold flex items-center gap-2">
                <span className="text-green-400">▲</span>
                Top Gainer
              </h3>
            </div>
            <div className="p-2">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-[#7F7F7F] text-[10px] uppercase">
                    <th className="text-left py-1.5 px-2 font-semibold">Name</th>
                    <th className="text-right py-1.5 px-2 font-semibold">Current</th>
                    <th className="text-right py-1.5 px-2 font-semibold">Δ1D</th>
                    <th className="text-right py-1.5 px-2 font-semibold">Δ7D</th>
                  </tr>
                </thead>
                <tbody>
                  {topGainers.map((project, idx) => (
                    <tr
                      key={project.id}
                      className="border-t border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-2 px-2">
                        <div className="flex items-center gap-1.5">
                          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-[8px]">
                            {project.name.charAt(0)}
                          </div>
                          <span className="text-white font-medium truncate">
                            {project.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-2 px-2 text-right text-white font-bold">
                        {project.mindshare.toFixed(2)}%
                      </td>
                      <td className="py-2 px-2 text-right">
                        <span className="text-green-400 font-bold">
                          +{(project.change7d * 0.3).toFixed(0)}bps
                        </span>
                      </td>
                      <td className="py-2 px-2 text-right">
                        <span className="text-green-400 font-bold">
                          +{project.change7d.toFixed(0)}bps
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Loser Table */}
          <div className="bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent border border-white/10 rounded-xl overflow-hidden">
            <div className="p-3 border-b border-white/10">
              <h3 className="text-white text-sm font-bold flex items-center gap-2">
                <span className="text-red-400">▼</span>
                Top Loser
              </h3>
            </div>
            <div className="p-2">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-[#7F7F7F] text-[10px] uppercase">
                    <th className="text-left py-1.5 px-2 font-semibold">Name</th>
                    <th className="text-right py-1.5 px-2 font-semibold">Current</th>
                    <th className="text-right py-1.5 px-2 font-semibold">Δ1D</th>
                    <th className="text-right py-1.5 px-2 font-semibold">Δ7D</th>
                  </tr>
                </thead>
                <tbody>
                  {topLosers.map((project, idx) => (
                    <tr
                      key={project.id}
                      className="border-t border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-2 px-2">
                        <div className="flex items-center gap-1.5">
                          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-[8px]">
                            {project.name.charAt(0)}
                          </div>
                          <span className="text-white font-medium truncate">
                            {project.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-2 px-2 text-right text-white font-bold">
                        {project.mindshare.toFixed(2)}%
                      </td>
                      <td className="py-2 px-2 text-right">
                        <span className="text-red-400 font-bold">
                          {(project.change7d * 0.3).toFixed(0)}bps
                        </span>
                      </td>
                      <td className="py-2 px-2 text-right">
                        <span className="text-red-400 font-bold">
                          {project.change7d.toFixed(0)}bps
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side - Treemap Heatmap */}
        <div className="lg:col-span-9">
          <div className="rounded-2xl bg-black/40 backdrop-blur-sm border border-white/10 shadow-2xl overflow-hidden h-full min-h-[600px]">
            <div className="p-4 h-full">
              <div className="flex flex-wrap gap-2 h-full content-start">
                {projects.map((project, index) => {
                  // Calculate box size based on mindshare percentage
                  const baseSize = project.mindshare;
                  const sizeClass =
                    baseSize > 8 ? "w-[48%] h-[280px]" :
                    baseSize > 6 ? "w-[31%] h-[280px]" :
                    baseSize > 4 ? "w-[23%] h-[180px]" :
                    baseSize > 3 ? "w-[18%] h-[180px]" :
                    baseSize > 2.5 ? "w-[15%] h-[140px]" :
                    "w-[12%] h-[120px]";

                  return (
                    <div key={project.id} className={sizeClass}>
                      <ProjectTile
                        project={project}
                        rank={
                          selectedRange === "top20"
                            ? index + 1
                            : selectedRange === "top21-50"
                              ? index + 21
                              : index + 51
                        }
                      />
                    </div>
                  );
                })}
              </div>

              {projects.length === 0 && (
                <div className="text-center py-16 text-white/40">
                  <p className="text-lg font-medium">No projects available for this range</p>
                  <p className="text-sm mt-2 text-white/30">Try selecting a different range</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
