import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { getAllJournalEntries } from "@/lib/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/about",
    "/philosophy",
    "/message",
    "/kobe-message",
    "/services",
    "/offices",
    "/team",
    "/recruit",
    "/journal",
    "/contact",
    "/privacy",
  ];

  const servicePaths = services.map((service) => `/services/${service.slug}`);
  const journalPaths = getAllJournalEntries().map((entry) => `/journal/${entry.slug}`);

  const paths = [...staticPaths, ...servicePaths, ...journalPaths];

  return paths.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
  }));
}
