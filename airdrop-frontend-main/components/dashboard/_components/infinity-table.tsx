"use client";

import { Campaign, LeaderboardTop3 } from "@/app/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetInfinityBoard } from "@/hooks/get-infinity-board";
import { getCurrencyDisplay, formatTokenAmount } from "@/lib/campaign";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useMe } from "@/hooks/get-me";

interface InfinityTableProps {
  campaign: Campaign;
}

export default function InfinityTable({ campaign }: InfinityTableProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const tableSentinelRef = useRef<HTMLTableRowElement>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false,
  );

  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useGetInfinityBoard(campaign.id);

  // Flatten all pages into a single array
  const infiniteLeaderBoard = data?.pages.flatMap((page) => page.data) || [];

  // Current user (for pinning "my rank")
  const { data: meData } = useMe();
  const myHandle = meData?.data?.twitterUsername?.toLowerCase();
  const myEntry = infiniteLeaderBoard.find(
    (item: LeaderboardTop3) =>
      item.twitterUsername?.toLowerCase() === (myHandle || ""),
  ) as LeaderboardTop3 | undefined;
  const otherEntries: LeaderboardTop3[] = myEntry
    ? infiniteLeaderBoard.filter(
        (item: LeaderboardTop3) =>
          item.twitterUsername?.toLowerCase() !== (myHandle || ""),
      )
    : infiniteLeaderBoard;

  // Ensure my entry is fetched even if it's not in the first page(s)
  const autoFetchAttemptsRef = useRef(0);
  const MAX_AUTO_FETCH_ATTEMPTS = 10;

  useEffect(() => {
    if (!myHandle) return;
    if (myEntry) return; // already found
    if (!hasNextPage) return; // no more pages
    if (isFetchingNextPage) return; // wait for ongoing fetch
    if (autoFetchAttemptsRef.current >= MAX_AUTO_FETCH_ATTEMPTS) return; // safety cap

    autoFetchAttemptsRef.current += 1;
    fetchNextPage().catch(() => {});
  }, [myEntry, myHandle, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const getRankBadgeClasses = (rank: number) => {
    if (rank <= 3)
      return "bg-gradient-to-br from-yellow-300 to-yellow-500 text-black"; // Top 1-3: Gold (brighter)
    if (rank <= 10)
      return "bg-gradient-to-br from-zinc-200 to-zinc-400 text-black"; // Top 4-10: Silver
    if (rank <= 20)
      return "bg-gradient-to-br from-[#8B5E34] to-[#6B4423] text-white"; // Top 11-20: Bronze (darker)
    return "bg-white/10 text-white";
  };

  const getRankTextSize = (rank: number) => {
    if (rank <= 3) return "text-2xl"; // Top 1-3 larger
    if (rank <= 10) return "text-xl"; // Top 4-10 slightly large
    if (rank <= 20) return "text-lg"; // Top 11-20 medium
    return "text-base";
  };

  // Set up Intersection Observer for infinite scroll
  useEffect(() => {
    console.log("Setting up Intersection Observer", {
      hasNextPage,
      isFetchingNextPage,
    });

    if (!hasNextPage) {
      console.log("No more pages to load");
      return;
    }

    // Use the appropriate sentinel based on the view
    const currentSentinel = isMobile
      ? sentinelRef.current
      : tableSentinelRef.current;

    if (!currentSentinel) {
      console.error("Sentinel ref is not attached to any element");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        console.log("Intersection Observer triggered", {
          isIntersecting: entry.isIntersecting,
          isFetchingNextPage,
          hasNextPage,
          isMobile,
        });

        if (entry.isIntersecting && !isFetchingNextPage) {
          console.log("Fetching next page...");
          fetchNextPage().catch((error) => {
            console.error("Failed to fetch next page:", error);
          });
        }
      },
      {
        root: null,
        rootMargin: "100px",
        threshold: 0.1,
      },
    );

    console.log("Observing sentinel element:", currentSentinel);
    observer.observe(currentSentinel);

    return () => {
      console.log("Cleaning up Intersection Observer");
      observer.unobserve(currentSentinel);
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage, isMobile]);

  // Detect mobile screen sizes
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Add event listener
    window.addEventListener("resize", checkIfMobile);

    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  // Desktop view (unchanged original table)
  if (!isMobile) {
    return (
      <div className="overflow-x-auto">
        <Table className={"dark text-white border-collapse min-w-full"}>
          <TableHeader className="before:hidden">
            <TableRow className="z-10 relative border-b rounded-t-[48px] bg-none webkit-after-mb-12 text-center text-[#B5B1B1] font-normal text-sm bg-transparent after:content-[''] after:absolute after:inset-0 after:border after:border-border after:border-b-0 after:rounded-t-[48px] after: after:z-10">
              <TableHead className="py-6 px-6 border-r">Rank</TableHead>
              <TableHead className="border-r">Ambassador</TableHead>
              <TableHead className="border-r">Total Actions</TableHead>
              <TableHead className="border-r">Total Scores</TableHead>
              <TableHead>Total Rewards</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="self-stretch">
            {/* Pinned: My Rank */}
            {!isLoading && myEntry && (
              <TableRow
                key={`me-${myEntry.rank}`}
                className="text-center font-bold rounded-full z-40 relative after:absolute after:inset-0 after:rounded-xl after:border-2 after:border-[#9747FF] after:pointer-events-none"
                aria-label="Your rank"
              >
                <TableCell
                  className={cn(
                    "relative before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border before:border-border before:border-t-0 before:border-r-0 before:border-b-0  before: before:bg-transparent before:content-['']",
                    "border-r py-6",
                  )}
                >
                  <div className="flex items-center justify-center gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center justify-center w-10 h-10 rounded-full font-extrabold",
                        getRankBadgeClasses(myEntry.rank),
                        getRankTextSize(myEntry.rank),
                      )}
                    >
                      {myEntry.rank}
                    </span>
                    {/* Remove medal SVGs as requested */}
                  </div>
                </TableCell>
                <TableCell
                  onClick={() =>
                    window.open(
                      `https://x.com/${myEntry.twitterUsername}`,
                      "_blank",
                    )
                  }
                  className={cn(
                    "relative cursor-pointer hover:underline before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border-0 before:border-border before: before:bg-transparent before:content-['']",
                    "border-r py-6",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={`https://unavatar.io/x/${myEntry.twitterUsername}`}
                      alt={myEntry.twitterUsername}
                      width={32}
                      height={32}
                      className="rounded-full object-cover w-8 h-8"
                    />
                    <div className="flex flex-col items-start">
                      <span className="text-white font-semibold">
                        @{myEntry.twitterUsername}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className={cn("border-r py-6")}>
                  {myEntry.totalActions || 0}
                </TableCell>
                <TableCell className={cn("border-r py-6")}>
                  {myEntry.totalEarnedPoints.toFixed(0)}
                </TableCell>
                <TableCell className={cn("border-l py-6")}>
                  {formatTokenAmount(
                    myEntry.totalEarnedTokens,
                    campaign.tokenTicker,
                    campaign.rewardCurrency,
                  )}{" "}
                  <span className="text-muted-foreground font-light">
                    {getCurrencyDisplay(
                      campaign.tokenTicker,
                      campaign.rewardCurrency,
                    )}
                  </span>
                </TableCell>
              </TableRow>
            )}
            {isLoading && infiniteLeaderBoard.length === 0 && (
              <TableRow className="z-10 relative">
                <TableCell colSpan={5} className="py-6">
                  <div className="flex justify-center items-center gap-3">
                    <div className="w-full h-full flex justify-center items-center">
                      <Loader2 className="h-12 w-12 text-[#9747ff] animate-spin" />
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            )}
            {!isLoading && infiniteLeaderBoard.length === 0 && (
              <TableRow className="z-10 relative">
                <TableCell colSpan={5} className="py-10">
                  <div className="text-center text-xl font-bold text-white">
                    No participants yet
                  </div>
                </TableCell>
              </TableRow>
            )}
            {otherEntries.map((item: LeaderboardTop3) => {
              const rank = item.rank;
              return (
                <TableRow
                  key={rank}
                  className="text-center font-bold rounded-full z-40 relative"
                >
                  <TableCell
                    className={cn(
                      "relative before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border before:border-border before:border-t-0 before:border-r-0 before:border-b-0  before: before:bg-transparent before:content-['']",
                      rank === infiniteLeaderBoard.length &&
                        "before:rounded-bl-[48px] before:border-t-0 before:border-b before:border-r-0",

                      "border-r py-6",
                    )}
                  >
                    <div className="flex items-center justify-center gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center justify-center w-10 h-10 rounded-full font-extrabold",
                          getRankBadgeClasses(rank),
                          getRankTextSize(rank),
                        )}
                      >
                        {rank}
                      </span>
                      {/* Remove medal SVGs as requested */}
                    </div>
                  </TableCell>
                  <TableCell
                    onClick={() =>
                      window.open(
                        `https://x.com/${item.twitterUsername}`,
                        "_blank",
                      )
                    }
                    className={cn(
                      "relative cursor-pointer hover:underline before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border-0 before:border-border before: before:bg-transparent before:content-['']",
                      rank === infiniteLeaderBoard.length &&
                        "before:border-t-0 before:border-b before:border-r-0",

                      "border-r py-6",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={`https://unavatar.io/x/${item.twitterUsername}`}
                        alt={item.twitterUsername}
                        width={32}
                        height={32}
                        className="rounded-full object-cover w-8 h-8"
                      />
                      <div className="flex flex-col items-start">
                        <span className="text-white font-semibold">
                          @{item.twitterUsername}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell
                    className={cn(
                      "relative before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border-0 before:border-border before: before:bg-transparent before:content-['']",
                      rank === infiniteLeaderBoard.length &&
                        "before:border-t-0 before:border-b before:border-r-0",

                      "border-r py-6",
                    )}
                  >
                    {item.totalActions || 0}
                  </TableCell>
                  <TableCell
                    className={cn(
                      "relative before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border-0 before:border-border before: before:bg-transparent before:content-['']",
                      rank === infiniteLeaderBoard.length &&
                        "before:border-t-0 before:border-b before:border-r-0",

                      "border-r py-6",
                    )}
                  >
                    {item.totalEarnedPoints.toFixed(0)}
                  </TableCell>
                  <TableCell
                    className={cn(
                      "relative before:absolute before:top-0 before:left-0 before:h-full before:w-full before:border before:border-border before:border-t-0 before:border-l-0 before:border-b-0  before: before:bg-transparent before:content-['']",
                      rank === infiniteLeaderBoard.length &&
                        "before:rounded-br-[48px] before:border-t-0 before:border-b before:border-l-0",

                      "border-l py-6",
                    )}
                  >
                    {formatTokenAmount(
                      item.totalEarnedTokens,
                      campaign.tokenTicker,
                      campaign.rewardCurrency,
                    )}{" "}
                    <span className="text-muted-foreground font-light">
                      {getCurrencyDisplay(
                        campaign.tokenTicker,
                        campaign.rewardCurrency,
                      )}
                    </span>
                  </TableCell>
                </TableRow>
              );
            })}
            {/* Sentinel element for infinite scroll in table */}
            <tr
              ref={tableSentinelRef}
              style={{ height: "1px" }}
              aria-hidden="true"
            />

            {/* Loading indicator for next page */}
            {isFetchingNextPage && (
              <tr>
                <td colSpan={5} className="py-4">
                  <div className="flex justify-center">
                    <Loader2 className="h-12 w-12 text-[#9747ff] animate-spin" />
                  </div>
                </td>
              </tr>
            )}
          </TableBody>
        </Table>
      </div>
    );
  }

  // Mobile view (card-based layout)
  return (
    <div className="w-full space-y-4">
      {/* Pinned: My Rank Card (mobile) */}
      {!isLoading && myEntry && (
        <div className="border rounded-xl p-4 text-white bg-white/5 relative">
          <div className="absolute inset-0 rounded-xl ring-2 ring-[#9747FF] pointer-events-none" />
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2">
                <span
                  className={cn(
                    "text-white w-9 h-9 rounded-full flex items-center justify-center font-extrabold",
                    getRankBadgeClasses(myEntry.rank),
                    getRankTextSize(myEntry.rank),
                  )}
                >
                  {myEntry.rank}
                </span>
                {/* Remove medal SVGs as requested */}
              </span>
              <span
                className="text-muted-foreground font-light cursor-pointer"
                onClick={() =>
                  window.open(
                    `https://x.com/${myEntry.twitterUsername}`,
                    "_blank",
                  )
                }
              >
                <span className="inline-flex items-center gap-2">
                  <Image
                    src={`https://unavatar.io/x/${myEntry.twitterUsername}`}
                    alt={myEntry.twitterUsername}
                    width={24}
                    height={24}
                    className="rounded-full object-cover w-6 h-6"
                  />
                  @{myEntry.twitterUsername}
                </span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <div>
              <div className="text-muted-foreground text-xs">Total Actions</div>
              <div className="font-bold">{myEntry.totalActions || 0}</div>
            </div>
            <div>
              <div className="text-muted-foreground text-xs">Total Scores</div>
              <div className="font-bold">
                {myEntry.totalEarnedPoints.toFixed(0)}
              </div>
            </div>
            <div className="col-span-2">
              <div className="text-muted-foreground text-xs">Total Rewards</div>
              <div className="font-bold">
                {formatTokenAmount(
                  myEntry.totalEarnedTokens,
                  campaign.tokenTicker,
                  campaign.rewardCurrency,
                )}{" "}
                <span className="text-muted-foreground font-light text-xs">
                  {getCurrencyDisplay(
                    campaign.tokenTicker,
                    campaign.rewardCurrency,
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
      {isLoading && infiniteLeaderBoard.length === 0 && (
        <div className="flex justify-center items-center py-6">
          <Loader2 className="h-12 w-12 text-[#9747ff] animate-spin" />
        </div>
      )}

      {!isLoading && infiniteLeaderBoard.length === 0 && (
        <div className="flex justify-center items-center py-6">
          <div className="text-center text-xl font-bold text-white">
            No participants yet
          </div>
        </div>
      )}

      {otherEntries.map((item: LeaderboardTop3) => {
        const rank = item.rank;
        return (
          <div
            key={rank}
            className="border  rounded-xl p-4 text-white bg-white/5"
          >
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-2">
                  <span
                    className={cn(
                      "text-white w-9 h-9 rounded-full flex items-center justify-center font-extrabold",
                      getRankBadgeClasses(rank),
                      getRankTextSize(rank),
                    )}
                  >
                    {rank}
                  </span>
                  {/* Remove medal SVGs as requested */}
                </span>
                <span
                  className="text-muted-foreground font-light cursor-pointer"
                  onClick={() =>
                    window.open(
                      `https://x.com/${item.twitterUsername}`,
                      "_blank",
                    )
                  }
                >
                  <span className="inline-flex items-center gap-2">
                    <Image
                      src={`https://unavatar.io/x/${item.twitterUsername}`}
                      alt={item.twitterUsername}
                      width={24}
                      height={24}
                      className="rounded-full object-cover w-6 h-6"
                    />
                    @{item.twitterUsername}
                  </span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div>
                <div className="text-muted-foreground text-xs">
                  Total Actions
                </div>
                <div className="font-bold">{item.totalActions || 0}</div>
              </div>
              <div>
                <div className="text-muted-foreground text-xs">
                  Total Scores
                </div>
                <div className="font-bold">
                  {item.totalEarnedPoints.toFixed(0)}
                </div>
              </div>
              <div className="col-span-2">
                <div className="text-muted-foreground text-xs">
                  Total Rewards
                </div>
                <div className="font-bold">
                  {formatTokenAmount(
                    item.totalEarnedTokens,
                    campaign.tokenTicker,
                    campaign.rewardCurrency,
                  )}{" "}
                  <span className="text-muted-foreground font-light text-xs">
                    {getCurrencyDisplay(
                      campaign.tokenTicker,
                      campaign.rewardCurrency,
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Sentinel element for infinite scroll on mobile */}
      <div ref={sentinelRef} style={{ height: "1px" }} aria-hidden="true" />

      {/* Loading indicator for next page on mobile */}
      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <Loader2 className="h-12 w-12 text-[#9747ff] animate-spin" />
        </div>
      )}
    </div>
  );
}
