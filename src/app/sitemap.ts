import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/business";
import { blogPosts } from "@/content/blog";
import { allRoutes, spokeLinks, townLinks } from "@/content/navigation";

// Pages from the first build. Pages added in the November 2026 expansion use
// their own date, and blog posts use their published or updated date.
const ORIGINAL = new Date("2026-10-21");
const EXPANSION = new Date("2026-11-20");

const priority: Record<string, number> = {
  "/": 1,
  "/residential-plumbing": 0.9,
  "/commercial": 0.9,
  "/jet-drain-cleaning": 0.9,
  "/sewer-line-repair": 0.8,
  "/heating": 0.8,
  "/backflow-testing": 0.8,
  "/emergency-plumber": 0.9,
  "/service-areas": 0.7,
  "/service-areas/bucks-county": 0.8,
  "/service-areas/montgomery-county": 0.8,
  "/service-areas/philadelphia": 0.8,
  "/about": 0.7,
  "/contact": 0.7,
  "/blog": 0.6,
  "/gallery": 0.5,
  "/privacy-policy": 0.2,
  "/terms": 0.2,
};

const spokes = new Set(spokeLinks.map((s) => s.href));
const towns = new Set(townLinks.map((t) => t.href));

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes.map((path) => {
    const post = path.startsWith("/blog/") ? blogPosts.find((p) => `/blog/${p.slug}` === path) : undefined;
    const isNew = spokes.has(path) || towns.has(path) || path === "/blog";
    return {
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      lastModified: post ? new Date(post.updated ?? post.published) : isNew ? EXPANSION : ORIGINAL,
      changeFrequency: path === "/privacy-policy" || path === "/terms" ? "yearly" : "monthly",
      priority: priority[path] ?? (spokes.has(path) ? 0.8 : towns.has(path) ? 0.7 : post ? 0.6 : 0.5),
    };
  });
}
