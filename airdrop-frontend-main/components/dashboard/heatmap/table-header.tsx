import React from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { SortField, SortOrder, SortIconProps } from "./table-types";
import { HeatmapSortOption } from "./heatmap-selector";

interface TableHeaderProps {
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
  heatmapOption?: HeatmapSortOption;
}

const SortIcon: React.FC<
  SortIconProps & { sortField: SortField; sortOrder: SortOrder }
> = ({ field, sortField, sortOrder }) => {
  if (sortField !== field) return null;
  return sortOrder === "desc" ? (
    <ChevronDown className="w-3 h-3" />
  ) : (
    <ChevronUp className="w-3 h-3" />
  );
};

export const TableHeader: React.FC<TableHeaderProps> = ({
  sortField,
  sortOrder,
  onSort,
  heatmapOption = "score",
}) => {
  const getColumnTitle = (option: HeatmapSortOption) => {
    switch (option) {
      case "score":
        return "Grinder Level";
      case "points":
        return "Grind Score";
      case "actions":
        return "Grind Actions";
      default:
        return "Grind Score";
    }
  };

  const getSortField = (option: HeatmapSortOption): SortField => {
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

  const mainSortField = getSortField(heatmapOption);

  return (
    <div className="grid grid-cols-4 gap-2 pb-2 mb-3 border-b border-white/10">
      <div className="text-[#7F7F7F] text-xs font-medium">User</div>
      <button
        onClick={() => onSort(mainSortField)}
        className="text-[#7F7F7F] text-xs font-medium hover:text-white transition-colors flex items-center gap-1 justify-center"
      >
        {getColumnTitle(heatmapOption)}
        <SortIcon
          field={mainSortField}
          sortField={sortField}
          sortOrder={sortOrder}
        />
      </button>
      <button
        onClick={() => onSort("weeklyDelta")}
        className="text-[#7F7F7F] text-xs font-medium hover:text-white transition-colors flex items-center gap-1 justify-center"
      >
        Weekly Δ
        <SortIcon
          field="weeklyDelta"
          sortField={sortField}
          sortOrder={sortOrder}
        />
      </button>
      <button
        onClick={() => onSort("monthlyDelta")}
        className="text-[#7F7F7F] text-xs font-medium hover:text-white transition-colors flex items-center gap-1 justify-center"
      >
        Monthly Δ
        <SortIcon
          field="monthlyDelta"
          sortField={sortField}
          sortOrder={sortOrder}
        />
      </button>
    </div>
  );
};
