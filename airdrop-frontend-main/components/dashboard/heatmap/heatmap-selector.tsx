import React from "react";
import { ChevronDown } from "lucide-react";

export type HeatmapSortOption = "score" | "points" | "actions";

export interface HeatmapSelectorProps {
  selectedOption: HeatmapSortOption;
  onChange: (option: HeatmapSortOption) => void;
}

const options: { value: HeatmapSortOption; label: string }[] = [
  { value: "score", label: "Top 20 Grinders by Level" },
  { value: "points", label: "Top 20 Grinders by Score" },
  { value: "actions", label: "Top 20 Grinders by Action" },
];

export const HeatmapSelector: React.FC<HeatmapSelectorProps> = ({
  selectedOption,
  onChange,
}) => {
  return (
    <div className="relative">
      <select
        value={selectedOption}
        onChange={(e) => onChange(e.target.value as HeatmapSortOption)}
        className="appearance-none bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg px-4 py-2 pr-8 text-white text-sm font-medium hover:bg-[rgba(255,255,255,0.05)] focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-200 cursor-pointer min-w-[240px]"
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-black text-white"
          >
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#7F7F7F] pointer-events-none" />
    </div>
  );
};
