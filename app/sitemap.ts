import type { MetadataRoute } from "next";
import { industries, services } from "./content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", "/industries", "/about", "/contact", ...services.map((s) => `/services/${s.id}`), ...industries.map((i) => `/industries/${i.id}`)];
  return paths.map((p) => ({ url: `https://adagard.com${p}`, changeFrequency: "monthly" }));
}
