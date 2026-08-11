import type { MetadataRoute } from "next";
import { caseStudies } from "@/content";
import { courseRoute, courses, lessonRoute, lessons } from "@/content/courseware";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const routes = ["", "/learn", "/courses", "/map", "/stack", "/lab", "/cases", "/about"];
  const lastModified = new Date("2026-08-11");
  return [
    ...routes.map((route) => ({ url: `${base}${route}`, lastModified, changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.8 })),
    ...courses.map((course) => ({ url: `${base}${courseRoute(course)}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...lessons.map((lesson) => ({ url: `${base}${lessonRoute(lesson)}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...caseStudies.map((item) => ({ url: `${base}/cases/${item.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
