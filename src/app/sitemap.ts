import type { MetadataRoute } from "next";
import rodsData from "@/data/rods/rods.json";
import type { Rod } from "@/types/rod";

const rods = rodsData as Rod[];
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://fishing-rod-wiki.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const rodPages = rods.map((rod) => ({
    url: `${BASE_URL}/rods/${rod.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/rods`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/rods/compare`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    ...rodPages,
  ];
}
