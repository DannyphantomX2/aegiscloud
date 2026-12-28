import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/platform", "/solutions", "/resources", "/about", "/contact", "/privacy", "/terms"];
  const posts = articles.map((a) => `/resources/${a.slug}`);
  return [...pages, ...posts].map((path) => ({ url: `${siteUrl}${path}` }));
}
