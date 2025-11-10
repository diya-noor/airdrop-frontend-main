import React, { useState } from "react";
import { TrendingDown } from "lucide-react";
import { useGetLeaderboard } from "@/hooks/leaderboard/get-leaderboard";
import { LeaderboardSortBy } from "@/app/types";
import { TableProps, SortField, SortOrder } from "./table-types";
import { TableHeader } from "./table-header";
import { UserRow } from "./user-row";
import { useSortedUsers } from "./table-hooks";
import "./scrollbar-styles.css";
import { ScrollArea } from "@/components/ui/scroll-area";
import { HeatmapSortOption } from "./heatmap-selector";

interface ExtendedTableProps extends TableProps {
  heatmapOption?: HeatmapSortOption;
}

export const LoserTable: React.FC<ExtendedTableProps> = ({
  title,
  heatmapOption = "score",
}) => {
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  // Map HeatmapSortOption to LeaderboardSortBy for API calls
  const getSortOption = (option: HeatmapSortOption): LeaderboardSortBy => {
    switch (option) {
      case "score":
        return "score";
      case "points":
        return "points";
      case "actions":
        return "actions";
      default:
        return "score";
    }
  };

  // Use the leaderboard data with selected sorting for bottom performers
  const { data: leaderboardData, isLoading: leaderboardLoading } =
    useGetLeaderboard({
      sort_by: getSortOption(heatmapOption),
      sort_order: "asc",
      page_size: 20,
    });

  // Get bottom performers based on selected criteria
  const leaderboardUsers = leaderboardData?.data?.users || [];
  const bottomPerformers = leaderboardUsers;

  const users = useSortedUsers(
    bottomPerformers,
    sortField,
    sortOrder,
    heatmapOption,
  );

  const isLoading = leaderboardLoading;
  const error =
    leaderboardData?.status === "error"
      ? { message: leaderboardData.error }
      : null;

  // Handle click to open X profile
  const handleUserClick = (username: string | null) => {
    if (username) {
      window.open(`https://x.com/${username}`, "_blank", "noopener,noreferrer");
    }
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // Toggle order if same field
      setSortOrder(sortOrder === "desc" ? "asc" : "desc");
    } else {
      // Set new field with desc as default for Growth Losers
      setSortField(field);
      setSortOrder("desc");
    }
  };

  if (isLoading) {
    return (
      <div>
        <div className="flex items-center gap-2 mb-3">
          <TrendingDown className="w-5 h-5 text-red-400" />
          <h3 className="text-white text-lg font-bold">{title}</h3>
        </div>
        <div className="bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg p-4 h-[380px] flex flex-col overflow-hidden min-h-0">
          <div className="h-6 bg-white/10 rounded mb-4 animate-pulse"></div>
          <ScrollArea className="flex-1 min-h-0">
            <div className="space-y-3 pr-1">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="h-12 bg-white/5 rounded animate-pulse"
                ></div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <div className="flex items-center gap-2 mb-3">
          <TrendingDown className="w-5 h-5 text-red-400" />
          <h3 className="text-white text-lg font-bold">{title}</h3>
        </div>
        <div className="bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg p-4 h-[380px] flex flex-col overflow-hidden min-h-0">
          <div className="text-red-400 text-center py-8">
            Error loading data: {error.message}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <TrendingDown className="w-5 h-5 text-red-400" />
        <h3 className="text-white text-lg font-bold">{title}</h3>
      </div>
      <div className="bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg p-4 h-[380px] flex flex-col overflow-hidden min-h-0">
        <TableHeader
          sortField={sortField}
          sortOrder={sortOrder}
          onSort={handleSort}
          heatmapOption={heatmapOption}
        />

        <ScrollArea className="flex-1 min-h-0">
          {users.map((user) => (
            <UserRow
              key={user.twitterUserId}
              user={user}
              onUserClick={handleUserClick}
              heatmapOption={heatmapOption}
            />
          ))}
        </ScrollArea>
      </div>
    </div>
  );
};
