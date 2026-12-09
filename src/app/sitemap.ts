import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { site } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}`]));
  return locales.map((lang) => ({
    url: `${site.url}/${lang}`,
    changeFrequency: "monthly",
    priority: lang === "en" ? 1 : 0.8,
    alternates: { languages },
  }));
}
