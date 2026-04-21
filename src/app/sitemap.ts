import type { MetadataRoute } from "next";
import { productRouteList } from "@/lib/product-catalog";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mccqa.mn";

const routes = [
  "",
  "/about",
  "/ecosystem",
  "/roadmap",
  "/initiative-100",
  "/pilot",
  ...productRouteList,
  "/use-cases/engineers",
  "/use-cases/projects",
  "/use-cases/organizations",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1.0 : 0.7,
  }));
}
