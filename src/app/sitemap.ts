import type { MetadataRoute } from "next";
import { alternateTable } from "@/lib/paths";
import { getSiteUrl, isIndexable } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable()) return [];
  const base = getSiteUrl();

  return alternateTable().flatMap((pair) =>
    (["en", "es"] as const).map((locale) => ({
      url: `${base}${pair[locale]}`,
      alternates: {
        languages: {
          "en-US": `${base}${pair.en}`,
          es: `${base}${pair.es}`,
          "x-default": `${base}${pair.en}`,
        },
      },
    })),
  );
}
