import type { Metadata } from "next";
import type { Locale } from "@/content/site";
import { site } from "@/content/site";

export function getSiteUrl() {
  const value = process.env.SITE_URL || "http://localhost:3000";
  return value.replace(/\/$/, "");
}

export function isIndexable() {
  return process.env.SITE_INDEXABLE === "true";
}

export function robotsMetadata(): Metadata["robots"] {
  if (isIndexable()) return { index: true, follow: true };
  return { index: false, follow: false };
}

type PageMetaInput = {
  locale: Locale;
  title: string;
  description: string;
  pathname: string;
  alternatePathname: string;
  absoluteTitle?: boolean;
};

export function pageMetadata({
  locale,
  title,
  description,
  pathname,
  alternatePathname,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const enPath = locale === "en" ? pathname : alternatePathname;
  const esPath = locale === "es" ? pathname : alternatePathname;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: pathname,
      languages: {
        "en-US": enPath,
        es: esPath,
        "x-default": enPath,
      },
    },
    openGraph: {
      title,
      description,
      url: pathname,
      siteName: site.name,
      locale: locale === "en" ? "en_US" : "es_ES",
      alternateLocale: locale === "en" ? ["es_ES"] : ["en_US"],
      type: "website",
    },
    robots: robotsMetadata(),
  };
}

export function businessJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "HousePainter",
    "@id": `${getSiteUrl()}/#business`,
    name: site.name,
    slogan: site.slogan[locale],
    url: getSiteUrl(),
    telephone: "+1-978-896-2861",
    email: site.email,
    description:
      locale === "en"
        ? "Residential and commercial painting in Massachusetts, including interior, exterior, and cabinet painting."
        : "Pintura residencial y comercial en Massachusetts, incluida la pintura interior, exterior y de gabinetes.",
    inLanguage: locale === "es" ? "es-US" : "en-US",
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Massachusetts",
      addressCountry: "US",
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: "MA",
      addressCountry: "US",
    },
    sameAs: [site.instagram],
    knowsLanguage: ["en", "es"],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${getSiteUrl()}${item.path}`,
    })),
  };
}
