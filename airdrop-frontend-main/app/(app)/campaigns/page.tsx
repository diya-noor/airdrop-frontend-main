import StartEarning from "@/components/start-earning/hero";
import { Metadata } from "next";
import { siteConfig } from "../../config";

export const metadata: Metadata = {
  title: "Web3 Campaigns - Earn Crypto Tokens for Social Media Activity",
  description:
    "Browse active Web3 campaigns and start earning cryptocurrency tokens for your X (Twitter) posts. Join performance-based airdrops with real rewards for genuine engagement.",
  keywords: [
    "Web3 campaigns",
    "crypto earning campaigns",
    "Twitter campaigns",
    "X campaigns",
    "social media rewards",
    "cryptocurrency airdrops",
    "token earning",
    "blockchain rewards",
    "crypto influencer campaigns",
    "Web3 social campaigns",
  ],
  openGraph: {
    title: "Web3 Campaigns - Earn Crypto Tokens for Social Media Activity",
    description:
      "Browse active Web3 campaigns and start earning cryptocurrency tokens for your X (Twitter) posts.",
    url: `${siteConfig.url}/campaigns`,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/campaigns/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "GrindFi Web3 Campaigns - Earn Crypto Tokens",
      },
    ],
  },
  twitter: {
    title: "Web3 Campaigns - Earn Crypto Tokens for Social Media Activity",
    description:
      "Browse active Web3 campaigns and start earning cryptocurrency tokens for your X (Twitter) posts.",
    images: [`${siteConfig.url}/campaigns/twitter-image`],
  },
  alternates: {
    canonical: `${siteConfig.url}/campaigns`,
  },
};

export default async function StartEarningPage() {
  return (
    <div className="flex justify-center flex-col items-center bg-black">
      {/* SEO Keywords - Hidden for Search Engines */}
      <div className="sr-only">
        <h1>Web3 Social Media Earning Campaigns</h1>
        <p>
          Active cryptocurrency earning campaigns, blockchain rewards programs,
          DeFi token airdrops, NFT reward campaigns, social media monetization,
          Twitter earning opportunities, X rewards programs, crypto community
          engagement, Web3 influencer campaigns, decentralized social rewards,
          blockchain social network campaigns, crypto content creator programs
        </p>
      </div>
      <main className="w-full">
        <StartEarning />
      </main>
    </div>
  );
}
