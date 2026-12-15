import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";

const publicRoutes = [
  "/",
  "/about",
  "/announcements",
  "/be-a-josephian",
  "/careers",
  "/data-privacy",
  "/news",
  "/privacy-policy",
  "/terms-of-service",
  "/what-we-offer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((pathname) => ({
    url: canonicalUrl(pathname),
  }));
}
