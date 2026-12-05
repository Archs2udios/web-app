import type { MetadataRoute } from "next";
import { projects, services, journals } from "@/lib/data";
import { siteUrl } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/work",
    "/services",
    "/studio",
    "/journal",
    "/contact",
    ...projects.map((item) => `/work/${item.slug}`),
    ...services.map((item) => `/services/${item.slug}`),
    ...journals.map((item) => `/journal/${item.slug}`),
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
