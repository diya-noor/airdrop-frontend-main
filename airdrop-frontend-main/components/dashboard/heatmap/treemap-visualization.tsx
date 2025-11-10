import React, { useMemo } from "react";
import { Grid3X3 } from "lucide-react";
import { User, Tile } from "./types";
import { UserTile } from "./user-tile";
import { generateTreemapLayout } from "./treemap-algorithm";
import { HeatmapSelector, HeatmapSortOption } from "./heatmap-selector";

interface TreemapVisualizationProps {
  users: User[];
  selectedOption?: HeatmapSortOption;
  onOptionChange?: (option: HeatmapSortOption) => void;
}

export const TreemapVisualization: React.FC<TreemapVisualizationProps> = ({
  users,
  selectedOption = "score",
  onOptionChange,
}) => {
  const containerWidth = 800; // Base width for calculations

  // Calculate optimal height, preferring to match left tables height for desktop
  const calculateOptimalHeight = (userCount: number, baseWidth: number) => {
    if (userCount === 0) return 400;

    // Target height to match left tables for desktop
    const targetDesktopHeight = 815;

    // Content-based minimum tile dimensions to accommodate all content
    const minTileWidth = 140; // Ensure space for avatar + rank + username + stats
    const minTileHeight = 100; // Ensure space for avatar + score + monthly + weekly stats

    // Check if we can fit all tiles comfortably in target height
    const tilesPerRow = Math.floor(baseWidth / minTileWidth);
    const requiredRows = Math.ceil(userCount / tilesPerRow);
    const requiredHeight = requiredRows * minTileHeight + 40; // Minimal padding

    // If content fits well in target height, use it
    if (requiredHeight <= targetDesktopHeight && userCount <= 50) {
      return targetDesktopHeight;
    }

    // For very small numbers, still use target height but with larger tiles
    if (userCount <= 6) {
      return targetDesktopHeight;
    }

    // For medium numbers, calculate optimal height but prefer target if close
    if (userCount <= 25) {
      const optimalHeight = requiredRows * (minTileHeight + 10) + 60; // Better spacing
      // If within 20% of target, use target height
      if (
        Math.abs(optimalHeight - targetDesktopHeight) / targetDesktopHeight <
        0.2
      ) {
        return targetDesktopHeight;
      }
      return Math.min(optimalHeight, targetDesktopHeight + 100); // Don't exceed target by much
    }

    // For larger datasets, allow height to grow but try to stay reasonable
    const compactHeight =
      Math.ceil(userCount / Math.floor(baseWidth / (minTileWidth * 0.85))) *
        (minTileHeight * 0.9) +
      80;

    // Prefer target height if possible, otherwise use calculated
    return Math.min(compactHeight, Math.max(targetDesktopHeight, 900));
  };

  const containerHeight = calculateOptimalHeight(users.length, containerWidth);

  const layout = useMemo(() => {
    return generateTreemapLayout(
      users,
      containerWidth,
      containerHeight,
      selectedOption,
    );
  }, [users, containerWidth, containerHeight, selectedOption]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Grid3X3 className="w-5 h-5 text-purple-400" />
          <h3 className="text-white text-lg font-bold">TOP GRIND Leaders</h3>
        </div>
        {onOptionChange && (
          <HeatmapSelector
            selectedOption={selectedOption}
            onChange={onOptionChange}
          />
        )}
      </div>
      <div
        className="rounded-xl bg-gradient-to-b from-white/5 to-transparent border border-white/20 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_10px_30px_-10px_rgba(0,0,0,0.5)]"
        style={{ height: `${containerHeight}px` }}
      >
        <div className="relative rounded-lg overflow-hidden bg-[rgba(0,0,0,0.25)] backdrop-blur-sm w-full h-full">
          {layout.map((tile: Tile) => (
            <div
              key={tile.user.twitterUserId}
              className="absolute"
              style={{
                left: `${(tile.x! / containerWidth) * 100}%`,
                top: `${(tile.y! / containerHeight) * 100}%`,
                width: `${(tile.width! / containerWidth) * 100}%`,
                height: `${(tile.height! / containerHeight) * 100}%`,
              }}
            >
              <UserTile
                user={tile.user}
                width={tile.width!}
                height={tile.height!}
                rank={tile.rank}
                sortBy={selectedOption}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
