"use client";

import React from "react";
import { MessageSquare, Heart, Repeat2, Eye } from "lucide-react";

interface Tweet {
  id: string;
  username: string;
  content: string;
  engagement: number;
  likes: number;
  retweets: number;
  views: number;
  project: string;
}

const mockTweets: Tweet[] = [
  {
    id: "1",
    username: "@cryptowhale",
    content:
      "Just discovered MONAD's revolutionary consensus mechanism. This is going to change everything! 🚀",
    engagement: 12450,
    likes: 3420,
    retweets: 1230,
    views: 45000,
    project: "MONAD",
  },
  {
    id: "2",
    username: "@defi_master",
    content:
      "SENTIENT's AI integration is mind-blowing. The future of DeFi is here.",
    engagement: 10230,
    likes: 2890,
    retweets: 980,
    views: 38000,
    project: "SENTIENT",
  },
  {
    id: "3",
    username: "@web3builder",
    content:
      "THEO protocol's latest update brings unprecedented scalability. Must check this out!",
    engagement: 9870,
    likes: 2560,
    retweets: 890,
    views: 32000,
    project: "THEO",
  },
];

export const TopTweetsSection: React.FC = () => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
  };

  return (
    <div className="bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent border border-white/10 rounded-2xl overflow-hidden shadow-2xl h-full">
      {/* Header */}
      <div className="p-6 border-b border-white/10 bg-gradient-to-r from-blue-900/10 via-transparent to-purple-900/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 shadow-lg">
            <MessageSquare className="w-5 h-5 text-blue-400" />
          </div>
          <h3 className="text-white text-lg font-bold">
            Top Tweets Driving Attention
          </h3>
        </div>
        <p className="text-[#8F8F8F] text-sm font-medium ml-11">
          Drill-down to see highest engagement posts
        </p>
      </div>

      {/* Tweets List */}
      <div className="divide-y divide-white/5">
        {mockTweets.map((tweet, index) => (
          <div
            key={tweet.id}
            className="p-5 hover:bg-gradient-to-r hover:from-purple-500/10 hover:via-transparent hover:to-blue-500/10 transition-all cursor-pointer group"
          >
            {/* User Info */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 via-purple-600 to-blue-600 flex items-center justify-center text-white text-sm font-bold shadow-lg ring-2 ring-white/10">
                {tweet.username.charAt(1).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-white font-semibold text-sm truncate group-hover:text-purple-300 transition-colors">
                    {tweet.username}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {tweet.project}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[#7F7F7F] text-xs font-bold">#{index + 1}</span>
              </div>
            </div>

            {/* Tweet Content */}
            <p className="text-white/90 text-sm mb-4 line-clamp-3 leading-relaxed">
              {tweet.content}
            </p>

            {/* Engagement Metrics */}
            <div className="flex items-center gap-4 text-xs text-[#9F9F9F] mb-3">
              <div className="flex items-center gap-1.5 font-medium">
                <Eye className="w-4 h-4 text-blue-400" />
                <span>{formatNumber(tweet.views)}</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <Heart className="w-4 h-4 text-pink-400" />
                <span>{formatNumber(tweet.likes)}</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <Repeat2 className="w-4 h-4 text-green-400" />
                <span>{formatNumber(tweet.retweets)}</span>
              </div>
            </div>

            {/* Total Engagement */}
            <div className="pt-3 border-t border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-[#8F8F8F] text-sm font-semibold">
                  Total Engagement
                </span>
                <span className="text-white font-bold text-base">
                  {formatNumber(tweet.engagement)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-white/10 bg-gradient-to-r from-purple-900/5 via-transparent to-blue-900/5">
        <button className="w-full text-purple-400 hover:text-purple-300 font-bold text-sm transition-all hover:gap-3 flex items-center justify-center gap-2">
          View all top tweets
          <span className="text-lg">→</span>
        </button>
      </div>
    </div>
  );
};
