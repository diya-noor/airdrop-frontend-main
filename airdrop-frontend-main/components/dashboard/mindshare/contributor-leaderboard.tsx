"use client";

import React from "react";
import { Trophy, ChevronDown } from "lucide-react";
import { TimeFrame } from "./mindshare-visualization";

interface ContributorLeaderboardProps {
  timeframe: TimeFrame;
  selectedProject: string;
  onProjectChange: (project: string) => void;
}

// Mock contributor data
const mockContributors = [
  {
    id: "1",
    rank: 1,
    username: "@cryptowhale",
    avatar: null,
    msp: 12450,
    change7d: 2340,
    change30d: 8920,
    topProject: "MONAD",
  },
  {
    id: "2",
    rank: 2,
    username: "@defi_master",
    avatar: null,
    msp: 10230,
    change7d: 1890,
    change30d: 6750,
    topProject: "SENTIENT",
  },
  {
    id: "3",
    rank: 3,
    username: "@web3builder",
    avatar: null,
    msp: 9870,
    change7d: 1560,
    change30d: 5890,
    topProject: "THEO",
  },
  {
    id: "4",
    rank: 4,
    username: "@nftcollector",
    avatar: null,
    msp: 8450,
    change7d: 1340,
    change30d: 4920,
    topProject: "BREVIS",
  },
  {
    id: "5",
    rank: 5,
    username: "@dao_voter",
    avatar: null,
    msp: 7890,
    change7d: 1120,
    change30d: 4230,
    topProject: "MEGEETH",
  },
  {
    id: "6",
    rank: 6,
    username: "@yield_farmer",
    avatar: null,
    msp: 7120,
    change7d: 980,
    change30d: 3650,
    topProject: "ALLORA",
  },
  {
    id: "7",
    rank: 7,
    username: "@protocol_dev",
    avatar: null,
    msp: 6780,
    change7d: 890,
    change30d: 3280,
    topProject: "VOOI",
  },
  {
    id: "8",
    rank: 8,
    username: "@blockchain_pro",
    avatar: null,
    msp: 6340,
    change7d: 760,
    change30d: 2890,
    topProject: "TRIA",
  },
];

export const ContributorLeaderboard: React.FC<
  ContributorLeaderboardProps
> = ({ selectedProject, onProjectChange }) => {
  const projects = [
    { value: "all", label: "All Projects" },
    { value: "monad", label: "MONAD" },
    { value: "sentient", label: "SENTIENT" },
    { value: "theo", label: "THEO" },
    { value: "brevis", label: "BREVIS" },
  ];

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return null;
  };

  return (
    <div className="bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-6 border-b border-white/10 bg-gradient-to-r from-purple-900/10 via-transparent to-blue-900/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30">
              <Trophy className="w-5 h-5 text-yellow-400" />
            </div>
            <h3 className="text-white text-xl font-bold">
              Top Contributors by Mindshare Points (MSP)
            </h3>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <select
              value={selectedProject}
              onChange={(e) => onProjectChange(e.target.value)}
              className="w-full appearance-none bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg px-4 py-2 pr-10 text-white text-sm font-medium cursor-pointer hover:border-[#FFFFFF80] transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            >
              {projects.map((project) => (
                <option key={project.value} value={project.value}>
                  {project.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60 pointer-events-none" />
          </div>
          <div className="relative">
            <select className="appearance-none bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg px-4 py-2 pr-10 text-white text-sm font-medium cursor-pointer hover:border-[#FFFFFF80] transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500/50">
              <option value="1d">1 Day</option>
              <option value="7d">7 Days</option>
              <option value="30d">30 Days</option>
              <option value="all">All Time</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02]">
              <th className="px-6 py-4 text-left text-xs font-bold text-[#A0A0A0] uppercase tracking-widest">
                Rank
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-[#A0A0A0] uppercase tracking-widest">
                Contributor
              </th>
              <th className="px-6 py-4 text-right text-xs font-bold text-[#A0A0A0] uppercase tracking-widest">
                MSP
              </th>
              <th className="px-6 py-4 text-right text-xs font-bold text-[#A0A0A0] uppercase tracking-widest">
                Δ 7D
              </th>
              <th className="px-6 py-4 text-right text-xs font-bold text-[#A0A0A0] uppercase tracking-widest">
                Δ 30D
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-[#A0A0A0] uppercase tracking-widest">
                Top Project
              </th>
            </tr>
          </thead>
          <tbody>
            {mockContributors.map((contributor) => (
              <tr
                key={contributor.id}
                className="border-b border-white/5 hover:bg-gradient-to-r hover:from-purple-500/10 hover:via-transparent hover:to-blue-500/10 transition-all cursor-pointer group"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    {getRankBadge(contributor.rank) && (
                      <span className="text-lg drop-shadow-lg">
                        {getRankBadge(contributor.rank)}
                      </span>
                    )}
                    <span className="text-white font-bold text-base">
                      #{contributor.rank}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 via-purple-600 to-blue-600 flex items-center justify-center text-white text-sm font-bold shadow-lg ring-2 ring-white/10">
                      {contributor.username.charAt(1).toUpperCase()}
                    </div>
                    <span className="text-white font-semibold group-hover:text-purple-300 transition-colors">
                      {contributor.username}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5 text-right">
                  <span className="text-white font-bold text-lg">
                    {formatNumber(contributor.msp)}
                  </span>
                </td>
                <td className="px-6 py-5 text-right">
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-500/20 text-green-300 text-sm font-bold border border-green-500/30 shadow-sm">
                    +{formatNumber(contributor.change7d)}
                  </span>
                </td>
                <td className="px-6 py-5 text-right">
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-500/20 text-green-300 text-sm font-bold border border-green-500/30 shadow-sm">
                    +{formatNumber(contributor.change30d)}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-300 text-sm font-bold border border-purple-500/30 shadow-sm">
                    {contributor.topProject}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-white/10 bg-gradient-to-r from-purple-900/5 via-transparent to-blue-900/5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#8F8F8F] font-medium">
            Showing {mockContributors.length} contributors
          </span>
          <button className="text-purple-400 hover:text-purple-300 font-bold transition-all hover:gap-3 flex items-center gap-2">
            View all
            <span className="text-lg">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};
