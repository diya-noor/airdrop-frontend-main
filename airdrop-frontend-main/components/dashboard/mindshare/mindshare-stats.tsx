"use client";

import React from "react";
import { Percent, Users, Eye, TrendingUp, ChevronDown } from "lucide-react";
import { TimeFrame } from "./mindshare-visualization";

const StatCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  value: string;
  growth: string;
  uniqueAuthors?: string;
  engagementPerView?: string;
  engagementGrowth?: string;
  momentum?: "up" | "down" | "neutral";
}> = ({
  icon,
  title,
  value,
  growth,
  uniqueAuthors,
  engagementPerView,
  engagementGrowth,
  momentum = "neutral",
}) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent border border-white/10 rounded-xl p-6 transition-all hover:border-white/20 hover:shadow-lg hover:shadow-purple-500/5 group">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 shadow-lg">
              {icon}
            </div>
            <span className="text-[#A0A0A0] text-sm font-semibold uppercase tracking-wider">
              {title}
            </span>
          </div>
          {momentum !== "neutral" && (
            <div
              className={`px-2.5 py-1 rounded-full text-xs font-bold shadow-lg ${
                momentum === "up"
                  ? "bg-green-500/20 text-green-300 border border-green-500/30"
                  : "bg-red-500/20 text-red-300 border border-red-500/30"
              }`}
            >
              {momentum === "up" ? "↑" : "↓"}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div>
            <div className="text-white text-4xl font-extrabold leading-none mb-2 tracking-tight">
              {value}
            </div>
            <div className="text-green-400 text-sm font-semibold flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              {growth}
            </div>
          </div>

          {(uniqueAuthors || engagementPerView || engagementGrowth) && (
            <div className="pt-4 border-t border-white/10 space-y-2.5">
              {uniqueAuthors && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#8F8F8F] font-medium">Unique authors</span>
                  <span className="text-white font-bold">{uniqueAuthors}</span>
                </div>
              )}
              {engagementPerView && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#8F8F8F] font-medium">Engagement per view</span>
                  <span className="text-white font-bold">
                    {engagementPerView}
                  </span>
                </div>
              )}
              {engagementGrowth && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#8F8F8F] font-medium">Engagement growth</span>
                  <span className="text-green-400 font-bold">
                    {engagementGrowth}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface MindshareStatsProps {
  timeframe: TimeFrame;
  onTimeframeChange: (timeframe: TimeFrame) => void;
}

export const MindshareStats: React.FC<MindshareStatsProps> = ({
  timeframe,
  onTimeframeChange,
}) => {
  const timeframeOptions: { value: TimeFrame; label: string }[] = [
    { value: "1d", label: "1 Day" },
    { value: "7d", label: "7 Days" },
    { value: "30d", label: "30 Days" },
    { value: "all-time", label: "All Time" },
  ];

  // Mock data - replace with actual API calls
  const stats = {
    mindshare: {
      value: "23.4%",
      growth: "+2.3% vs last period",
      uniqueAuthors: "1,247",
      engagementPerView: "4.2",
      engagementGrowth: "+12.5%",
      momentum: "up" as const,
    },
    totalEngagement: {
      value: "847.2K",
      growth: "+15.8% vs last period",
      momentum: "up" as const,
    },
    uniqueAuthors: {
      value: "1,247",
      growth: "+8.3% vs last period",
      momentum: "up" as const,
    },
    engagementPerView: {
      value: "4.2",
      growth: "+3.1% vs last period",
      momentum: "up" as const,
    },
  };

  return (
    <div className="space-y-4 mb-8">
      {/* Timeframe Selector */}
      <div className="flex justify-between items-center">
        <h3 className="text-white text-lg font-bold">Heatmap Chart</h3>
        <div className="relative">
          <select
            value={timeframe}
            onChange={(e) => onTimeframeChange(e.target.value as TimeFrame)}
            className="appearance-none bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg px-4 py-2 pr-10 text-white text-sm font-medium cursor-pointer hover:border-[#FFFFFF80] transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500/50"
          >
            {timeframeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60 pointer-events-none" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<Percent className="w-5 h-5 text-purple-400" />}
          title="% of the mindshare"
          value={stats.mindshare.value}
          growth={stats.mindshare.growth}
          uniqueAuthors={stats.mindshare.uniqueAuthors}
          engagementPerView={stats.mindshare.engagementPerView}
          engagementGrowth={stats.mindshare.engagementGrowth}
          momentum={stats.mindshare.momentum}
        />
        <StatCard
          icon={<TrendingUp className="w-5 h-5 text-blue-400" />}
          title="Total engagement"
          value={stats.totalEngagement.value}
          growth={stats.totalEngagement.growth}
          momentum={stats.totalEngagement.momentum}
        />
        <StatCard
          icon={<Users className="w-5 h-5 text-green-400" />}
          title="Unique authors"
          value={stats.uniqueAuthors.value}
          growth={stats.uniqueAuthors.growth}
          momentum={stats.uniqueAuthors.momentum}
        />
        <StatCard
          icon={<Eye className="w-5 h-5 text-orange-400" />}
          title="Engagement per view"
          value={stats.engagementPerView.value}
          growth={stats.engagementPerView.growth}
          momentum={stats.engagementPerView.momentum}
        />
      </div>
    </div>
  );
};
