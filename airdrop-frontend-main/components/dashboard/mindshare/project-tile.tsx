"use client";

import React from "react";

interface Project {
  id: string;
  name: string;
  mindshare: number;
  change7d: number;
  change30d: number;
  trend: "up" | "down" | "neutral";
  color: string;
}

interface ProjectTileProps {
  project: Project;
  rank: number;
}

export const ProjectTile: React.FC<ProjectTileProps> = ({ project, rank }) => {
  const getRankBadge = () => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return null;
  };

  const getBackgroundColor = () => {
    // Color based on mindshare percentage (higher = greener, lower = redder)
    const percentage = project.mindshare;

    if (percentage > 7) {
      return "bg-gradient-to-br from-emerald-700/90 via-emerald-800/80 to-emerald-900/70";
    } else if (percentage > 5) {
      return "bg-gradient-to-br from-teal-700/90 via-teal-800/80 to-teal-900/70";
    } else if (percentage > 4) {
      return "bg-gradient-to-br from-green-800/90 via-green-900/80 to-green-950/70";
    } else if (percentage > 3) {
      return "bg-gradient-to-br from-slate-700/90 via-slate-800/80 to-slate-900/70";
    } else if (percentage > 2.5) {
      return "bg-gradient-to-br from-rose-800/90 via-rose-900/80 to-rose-950/70";
    } else {
      return "bg-gradient-to-br from-red-900/90 via-red-950/80 to-red-950/70";
    }
  };

  // Generate random sparkline data for visual effect
  const generateSparkline = () => {
    const points = 12;
    const data = [];
    let current = 50;

    for (let i = 0; i < points; i++) {
      current += (Math.random() - 0.5) * 20;
      current = Math.max(20, Math.min(80, current));
      data.push(current);
    }

    // Trend the data based on project trend
    if (project.trend === "up") {
      return data.map((val, idx) => val + (idx * 3));
    } else if (project.trend === "down") {
      return data.map((val, idx) => val - (idx * 3));
    }
    return data;
  };

  const sparklineData = generateSparkline();
  const pathPoints = sparklineData
    .map((val, idx) => {
      const x = (idx / (sparklineData.length - 1)) * 100;
      const y = 100 - Math.max(0, Math.min(100, val));
      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  return (
    <div
      className={`relative overflow-hidden ${getBackgroundColor()} border border-[#FFFFFF20] rounded-lg p-2.5 transition-all hover:border-[#FFFFFF40] hover:shadow-lg hover:shadow-purple-500/10 cursor-pointer group h-full`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header with Rank and Badge */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-1.5">
            {getRankBadge() && (
              <span className="text-sm leading-none drop-shadow-lg">
                {getRankBadge()}
              </span>
            )}
            <span className="text-[#7F7F7F] text-[10px] font-semibold">
              #{rank}
            </span>
          </div>

          {/* Trend indicator circle */}
          <div
            className={`w-1.5 h-1.5 rounded-full ${
              project.trend === "up"
                ? "bg-green-400 shadow-lg shadow-green-400/50"
                : project.trend === "down"
                  ? "bg-red-400 shadow-lg shadow-red-400/50"
                  : "bg-gray-400"
            }`}
          />
        </div>

        {/* Project Name */}
        <div className="mb-2">
          <h4 className="text-white font-bold text-sm truncate group-hover:text-purple-300 transition-colors drop-shadow-sm">
            {project.name}
          </h4>
        </div>

        {/* Mindshare Percentage - Large and prominent */}
        <div className="mb-2">
          <div className="text-white text-2xl font-extrabold leading-none tracking-tight">
            {project.mindshare.toFixed(2)}%
          </div>
        </div>

        {/* Mini Sparkline Chart */}
        <div className="h-8 mb-2 relative">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {/* Area fill */}
            <defs>
              <linearGradient id={`gradient-${project.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop
                  offset="0%"
                  stopColor={
                    project.trend === "up"
                      ? "#10b981"
                      : project.trend === "down"
                        ? "#ef4444"
                        : "#6b7280"
                  }
                  stopOpacity="0.3"
                />
                <stop
                  offset="100%"
                  stopColor={
                    project.trend === "up"
                      ? "#10b981"
                      : project.trend === "down"
                        ? "#ef4444"
                        : "#6b7280"
                  }
                  stopOpacity="0.05"
                />
              </linearGradient>
            </defs>

            {/* Area path */}
            <path
              d={`${pathPoints} L 100 100 L 0 100 Z`}
              fill={`url(#gradient-${project.id})`}
            />

            {/* Line path */}
            <path
              d={pathPoints}
              fill="none"
              stroke={
                project.trend === "up"
                  ? "#10b981"
                  : project.trend === "down"
                    ? "#ef4444"
                    : "#6b7280"
              }
              strokeWidth="2"
              className="drop-shadow-sm"
            />
          </svg>
        </div>

        {/* Change Indicators */}
        <div className="flex items-center gap-1.5 text-xs">
          <span
            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded font-bold text-[10px] ${
              project.change7d >= 0
                ? "bg-green-500/20 text-green-300 border border-green-500/30"
                : "bg-red-500/20 text-red-300 border border-red-500/30"
            }`}
          >
            {project.change7d >= 0 ? "▲" : "▼"}
            {Math.abs(project.change7d).toFixed(1)}%
          </span>
          <span className="text-[#9F9F9F] font-medium text-[10px]">7D</span>
        </div>
      </div>
    </div>
  );
};
