export const CampaignCardSkeleton = () => (
  <div className="p-4 border border-muted/30 rounded-lg bg-[rgba(255,255,255,0.03)]">
    <div className="flex items-center gap-3 mb-3">
      <div className="h-12 w-12 rounded-full bg-white/10 animate-pulse" />
      <div className="flex-1">
        <div className="h-5 w-32 bg-white/10 rounded animate-pulse mb-2" />
        <div className="h-4 w-20 bg-white/10 rounded animate-pulse" />
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2 text-sm my-3 ms-14">
      <div>
        <div className="h-4 w-24 bg-white/10 rounded animate-pulse mb-2" />
        <div className="h-6 w-32 bg-white/10 rounded animate-pulse" />
      </div>
    </div>
    <div className="flex justify-between gap-4">
      <div className="h-10 w-32 bg-white/10 rounded animate-pulse" />
      <div className="text-right">
        <div className="h-4 w-16 bg-white/10 rounded animate-pulse mb-1" />
        <div className="h-3 w-24 bg-white/10 rounded animate-pulse" />
      </div>
    </div>
  </div>
);
