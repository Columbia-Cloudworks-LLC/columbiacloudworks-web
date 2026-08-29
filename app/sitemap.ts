import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

const routes = ["/", "/about", "/privacy", "/terms"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified,
  }));
}
