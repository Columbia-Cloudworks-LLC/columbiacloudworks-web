import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

import { projects } from "@/lib/projects";

const routes = [
  "/",
  "/about",
  "/privacy",
  "/terms",
  "/projects",
  ...projects.map(({ path }) => path),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified,
  }));
}
