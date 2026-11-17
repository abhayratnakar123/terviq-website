import type { MetadataRoute } from "next";

import { publishedProjects } from "@/lib/content/projects";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/services", "/work", "/about", "/contact", "/privacy"].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : path === "/privacy" ? 0.3 : 0.8,
  }));

  const caseStudies = publishedProjects.map((p) => ({
    url: absoluteUrl(`/work/${p.slug}`),
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...caseStudies];
}
