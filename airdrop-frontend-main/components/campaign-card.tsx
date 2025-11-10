"use client";

import Image from "next/image";
import Link from "next/link";
import { Campaign } from "@/app/types";
import { getCurrencyDisplay } from "@/lib/campaign";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Clock from "@/components/icons/clock";
import People from "@/components/icons/people";
import { Info } from "lucide-react";
import { ProfileAvatar } from "@/components/ui/profile-avatar";

interface CampaignCardProps {
  campaign: Campaign;
  isActive: boolean;
  isJoined: boolean;
  isEnded: boolean;
  buttonText: string;
  onCampaignClick: (campaign: Campaign) => void;
  formatDate: (date: Date) => string;
  getCampaignDates: (campaign: Campaign) => { startDate: Date; endDate: Date };
  getAvatarUrl: (handle: string) => string;
  isUpcoming?: boolean;
}

export function CampaignCard({
  campaign,
  isActive,
  isJoined,
  isEnded,
  buttonText,
  onCampaignClick,
  formatDate,
  getCampaignDates,
  getAvatarUrl,
  isUpcoming = false,
}: CampaignCardProps) {
  const { startDate, endDate } = getCampaignDates(campaign);

  const renderBadge = () => {
    if (
      campaign.isPreTge === "true" &&
      campaign.tgeAnticipatedYear &&
      campaign.tgeAnticipatedMonth
    ) {
      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      const tgeDate = `${monthNames[campaign.tgeAnticipatedMonth - 1]} ${campaign.tgeAnticipatedYear}`;
      return (
        <Popover>
          <PopoverTrigger asChild>
            <Badge className="bg-gradient-to-r from-[#9747FF] to-[#7B2FD9] border-0 text-white font-semibold cursor-pointer hover:opacity-90 transition-opacity">
              Pre-TGE <Info className="w-3 h-3 ml-1" />
            </Badge>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-3 text-sm bg-[#1a1a1a] border-muted/30">
            <div className="font-semibold mb-1 text-white">Anticipated TGE</div>
            <div className="text-muted-foreground">{tgeDate}</div>
          </PopoverContent>
        </Popover>
      );
    } else if (campaign.liveTokenNetwork && campaign.liveTokenAddress) {
      return (
        <Popover>
          <PopoverTrigger asChild>
            <Badge className="bg-gradient-to-r from-[#2DFFB5] to-[#1DD9A0] border-0 text-black font-semibold cursor-pointer hover:opacity-90 transition-opacity">
              Live Token <Info className="w-3 h-3 ml-1" />
            </Badge>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-3 text-sm bg-[#1a1a1a] border-muted/30">
            <div className="space-y-2">
              <div>
                <div className="font-semibold text-white">Network</div>
                <div className="text-muted-foreground">
                  {campaign.liveTokenNetwork}
                </div>
              </div>
              <div>
                <div className="font-semibold text-white">Contract Address</div>
                <div className="text-muted-foreground font-mono text-xs break-all">
                  {campaign.liveTokenAddress}
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      );
    }
    return null;
  };

  return (
    <div className="p-4 border border-muted/30 rounded-lg bg-[rgba(255,255,255,0.03)] relative">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3 flex-1">
          <Link
            href={`https://x.com/${campaign.projectHandle}`}
            target="_blank"
          >
            <ProfileAvatar
              username={
                campaign.projectHandle.startsWith("@")
                  ? campaign.projectHandle.slice(1)
                  : campaign.projectHandle
              }
              size={48}
              className="rounded-full w-12 h-12"
            />
          </Link>
          <div className="flex-1">
            <div className="text-lg font-bold text-white">{campaign.name}</div>
            <div className="flex flex-col gap-2 mt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <People />
                {campaign.participantCount}
              </div>
              {isJoined && (
                <div className="text-green-400 text-xs">
                  ✓ {isActive ? "Joined" : "Participated"}
                </div>
              )}
            </div>
          </div>
        </div>
        {renderBadge()}
      </div>

      <div className="grid text-sm my-3 ms-14">
        <div>
          <div className="text-[#B5B1B1] text-xl">Daily Reward</div>
          <div className="text-[#46ffb6] text-2xl">
            <span className="font-normal">{campaign.dailyTokenRewardPool}</span>{" "}
            {getCurrencyDisplay(campaign.tokenTicker, campaign.rewardCurrency)}
          </div>
        </div>
      </div>

      <div className="flex justify-between gap-4">
        <Button
          variant="purpleGradient"
          className="w-fit"
          onClick={() => onCampaignClick(campaign)}
        >
          {isEnded
            ? "View Results"
            : isActive
              ? "Start Earning"
              : isJoined
                ? "View Campaign"
                : buttonText}
        </Button>
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <Clock />
            {isActive ? "Running" : isUpcoming ? "Upcoming" : "Ended"}
          </div>
          <div className="text-xs text-muted-foreground ml-5">
            Start: {formatDate(startDate)} | End: {formatDate(endDate)}
          </div>
        </div>
      </div>
    </div>
  );
}
