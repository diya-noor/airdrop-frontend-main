import { Hero } from "@/components/hero";
import { Metadata } from "next";
import { siteConfig } from "../../config";

export const metadata: Metadata = {
  title: `${siteConfig.shortName} - ${siteConfig.tagline}`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.shortName} - ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    type: "website",
  },
  twitter: {
    title: `${siteConfig.shortName} - ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Page() {
  return (
    <div className="bg-black overflow-x-clip">
      <main>
        <Hero />
      </main>
    </div>
  );
}
