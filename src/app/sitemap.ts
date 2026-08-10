import type { MetadataRoute } from "next";
import { caseStudies } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const routes = ["", "/learn", "/map", "/stack", "/lab", "/cases", "/about"];
  return [...routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date("2026-08-11"), changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.8 })), ...caseStudies.map((item) => ({ url: `${base}/cases/${item.slug}`, lastModified: new Date("2026-08-11"), changeFrequency: "monthly" as const, priority: 0.7 }))];
}
