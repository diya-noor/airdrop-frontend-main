"use client";
import { Loader2 } from "lucide-react";
import React from "react";

interface EmptyStateProps {
  searchTerm?: string;
  isLoading?: boolean;
}

export const EmptyState = React.memo(
  ({ searchTerm, isLoading }: EmptyStateProps) => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="h-12 w-12 text-[#9747ff] animate-spin" />
        </div>
      );
    }

    if (searchTerm) {
      return (
        <div className="text-center py-12">
          <div className="text-xl font-bold text-gray-400 mb-2">
            No campaigns found
          </div>
          <div className="text-gray-500">
            No campaigns match your search for &apos;{searchTerm}&apos;
          </div>
        </div>
      );
    }

    return (
      <div className="text-center py-12">
        <div className="text-xl font-bold text-gray-400 mb-2">
          No campaigns available
        </div>
        <div className="text-gray-500">Check back later for new campaigns</div>
      </div>
    );
  },
);

EmptyState.displayName = "EmptyState";
