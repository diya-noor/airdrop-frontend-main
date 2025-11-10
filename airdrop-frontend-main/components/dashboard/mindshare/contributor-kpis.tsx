"use client";

import React from "react";
import { Users, Award, TrendingUp } from "lucide-react";
import { TimeFrame } from "./mindshare-visualization";

interface ContributorKPIsProps {
  timeframe: TimeFrame;
}

export const ContributorKPIs: React.FC<ContributorKPIsProps> = ({
  timeframe,
}) => {
  // Mock data - replace with actual API calls
  const kpis = {
    totalContributors: 3247,
    totalMSP: 847234,
    avgAttentionPerUser: 261.2,
    topContributorGain7d: 1247,
    topContributorGain30d: 3891,
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Total Contributors */}
      <div className="relative overflow-hidden bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent border border-white/10 rounded-xl p-6 transition-all hover:border-white/20 hover:shadow-lg hover:shadow-blue-500/10 group">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 shadow-lg">
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <span className="text-[#A0A0A0] text-sm font-semibold uppercase tracking-wider">
              Total Contributors
            </span>
          </div>
          <div className="text-white text-4xl font-extrabold mb-3 tracking-tight">
            {formatNumber(kpis.totalContributors)}
          </div>
          <div className="flex gap-2 text-xs">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-500/20 text-green-300 font-bold border border-green-500/30">
              +{formatNumber(kpis.topContributorGain7d)}
              <span className="text-[#9F9F9F]">7D</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-500/20 text-green-300 font-bold border border-green-500/30">
              +{formatNumber(kpis.topContributorGain30d)}
              <span className="text-[#9F9F9F]">30D</span>
            </span>
          </div>
        </div>
      </div>

      {/* Total MSP Emitted */}
      <div className="relative overflow-hidden bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent border border-white/10 rounded-xl p-6 transition-all hover:border-white/20 hover:shadow-lg hover:shadow-purple-500/10 group">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 shadow-lg">
              <Award className="w-5 h-5 text-purple-400" />
            </div>
            <span className="text-[#A0A0A0] text-sm font-semibold uppercase tracking-wider">
              Total MSP Emitted
            </span>
          </div>
          <div className="text-white text-4xl font-extrabold mb-3 tracking-tight">
            {formatNumber(kpis.totalMSP)}
          </div>
          <div className="text-sm text-[#8F8F8F] font-medium">
            Mindshare Points distributed
          </div>
        </div>
      </div>

      {/* Avg Attention/User */}
      <div className="relative overflow-hidden bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent border border-white/10 rounded-xl p-6 transition-all hover:border-white/20 hover:shadow-lg hover:shadow-orange-500/10 group">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30 shadow-lg">
              <TrendingUp className="w-5 h-5 text-orange-400" />
            </div>
            <span className="text-[#A0A0A0] text-sm font-semibold uppercase tracking-wider">
              Avg Attention/User
            </span>
          </div>
          <div className="text-white text-4xl font-extrabold mb-3 tracking-tight">
            {kpis.avgAttentionPerUser.toFixed(1)}
          </div>
          <div className="text-sm text-green-400 font-bold flex items-center gap-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            +12.3% vs last period
          </div>
        </div>
      </div>
    </div>
  );
};
