import type { MetadataRoute } from "next";

const BASE = "https://oneworldprofessionals.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/future", "/faq", "/blog", "/contact"];
  return routes.map(r => ({
    url: BASE + r,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: r === "" ? 1 : 0.8,
  }));
}
