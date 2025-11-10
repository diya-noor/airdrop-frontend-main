# GetCULTD Mindshare UI Dashboard

Professional dashboard for visualizing mindshare trends, engagement metrics, and contributor performance.

## Features

### Project View
- **Heatmap Chart**: Mindshare trend visualization over time per project
  - Timeframe selector: 1d, 7d, 30d, all-time
  - Project range views: Top 20, Top 21-50, Top 51-100

- **Metric Cards**:
  - % of the mindshare
  - Total engagement
  - Unique authors
  - Engagement per view
  - Engagement growth vs. last window
  - Momentum indicator

### Contributor View
- **Leaderboard**: Top contributors by Mindshare Points (MSP)
  - Filter by project
  - Filter by timeframe (1d, 7d, 30d, all-time)
  - Shows rank, username, MSP, 7d/30d deltas, and top project

- **KPI Cards**:
  - Total contributors
  - Total MSP emitted
  - Average attention per user

- **Top Tweets Section**: User drill-down showing highest engagement posts
  - Tweet content preview
  - Engagement metrics (views, likes, retweets)
  - Project association

## Components

```
components/dashboard/mindshare/
├── mindshare-visualization.tsx    # Main container component
├── mindshare-stats.tsx           # Stat cards with timeframe selector
├── project-heatmap-section.tsx   # Project heatmap grid with range selector
├── project-tile.tsx              # Individual project tile with trends
├── contributor-section.tsx       # Contributor view container
├── contributor-leaderboard.tsx   # MSP leaderboard table
├── contributor-kpis.tsx          # KPI metric cards
└── top-tweets-section.tsx        # Top tweets drill-down
```

## Styling

Matches the professional dark theme of GetCULTD:
- Glass morphism effects: `bg-[rgba(255,255,255,0.03)]`
- Border styling: `border border-[#FFFFFF52]`
- Gradient backgrounds: `bg-gradient-to-b from-white/5 to-transparent`
- Purple accent color: `#9747FF` (var `--custom-purple`)
- Hover states for better UX
- Responsive grid layouts

## Usage

The dashboard is available at `/dashboard` route.

```tsx
import MindshareVisualization from "@/components/dashboard/mindshare/mindshare-visualization";

export default function DashboardPage() {
  return <MindshareVisualization />;
}
```

## Data Integration

Currently uses mock data. Replace with actual API calls:

1. Update `mindshare-stats.tsx` to fetch real metrics
2. Update `project-heatmap-section.tsx` with project data API
3. Update `contributor-leaderboard.tsx` with contributor data API
4. Update `contributor-kpis.tsx` with KPI data API
5. Update `top-tweets-section.tsx` with tweets data API

## Design Reference

Based on the Kaito example (https://yaps.kaito.ai/pre-tge) and GetCULTD specifications:
- Treemap-style heatmap visualization
- Color-coded project tiles (green = up, red = down, gray = neutral)
- Rank badges for top 3 positions
- Delta indicators for 7d and 30d changes
- Professional, sober color scheme
