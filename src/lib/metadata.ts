import { publishedServices } from "@/content/catalog";
import { locales, type Locale } from "@/content/site";
import { serviceCopy } from "@/content/service-copy";
import { t } from "@/content/copy";
import { publishedProjects } from "@/content/projects";
import {
  aboutPath,
  contactPath,
  homePath,
  projectPath,
  projectsPath,
  serviceAreaPath,
  servicePath,
  servicesPath,
  type ResolvedRoute,
} from "@/lib/paths";
import { pageMetadata } from "@/lib/seo";

const homeDescription = {
  en: "Residential and commercial painting in Massachusetts, including interior, exterior, and cabinet painting. Request an estimate from BCS Painting And Services.",
  es: "Pintura residencial y comercial en Massachusetts, incluida la pintura interior, exterior y de gabinetes. Solicite un presupuesto a BCS Painting And Services.",
};

export function pathFor(locale: Locale, route: ResolvedRoute) {
  switch (route.kind) {
    case "home":
      return homePath(locale);
    case "about":
      return aboutPath(locale);
    case "services":
      return servicesPath(locale);
    case "service":
      return servicePath(locale, route.serviceId);
    case "projects":
      return projectsPath(locale);
    case "project":
      return projectPath(locale, route.projectId);
    case "serviceArea":
      return serviceAreaPath(locale);
    case "contact":
      return contactPath(locale);
  }
}

export function metadataFor(locale: Locale, route: ResolvedRoute) {
  const d = t(locale);
  const other: Locale = locale === "en" ? "es" : "en";
  const pathname = pathFor(locale, route);
  const alternatePathname = pathFor(other, route);

  if (route.kind === "home") {
    return pageMetadata({
      locale,
      title: `${d.hero.title} | BCS Painting`,
      description: homeDescription[locale],
      pathname,
      alternatePathname,
      absoluteTitle: true,
    });
  }

  if (route.kind === "about") {
    return pageMetadata({
      locale,
      title: d.about.metaTitle,
      description: d.about.metaDescription,
      pathname,
      alternatePathname,
    });
  }

  if (route.kind === "services") {
    return pageMetadata({
      locale,
      title: d.servicesPage.metaTitle,
      description: d.servicesPage.metaDescription,
      pathname,
      alternatePathname,
    });
  }

  if (route.kind === "service") {
    const copy = serviceCopy[route.serviceId];
    const service = publishedServices.find((item) => item.id === route.serviceId);
    return pageMetadata({
      locale,
      title: copy?.metaTitle[locale] ?? service?.nav[locale] ?? d.nav.services,
      description: copy?.metaDescription[locale] ?? d.servicesPage.metaDescription,
      pathname,
      alternatePathname,
    });
  }

  if (route.kind === "projects") {
    return pageMetadata({
      locale,
      title: d.projects.metaTitle,
      description: d.projects.metaDescription,
      pathname,
      alternatePathname,
    });
  }

  if (route.kind === "project") {
    const project = publishedProjects.find((item) => item.id === route.projectId);
    return pageMetadata({
      locale,
      title: project?.title[locale] ?? d.projects.metaTitle,
      description: project?.summary[locale] ?? d.projects.metaDescription,
      pathname,
      alternatePathname,
    });
  }

  if (route.kind === "serviceArea") {
    return pageMetadata({
      locale,
      title: d.area.metaTitle,
      description: d.area.metaDescription,
      pathname,
      alternatePathname,
    });
  }

  return pageMetadata({
    locale,
    title: d.contact.metaTitle,
    description: d.contact.metaDescription,
    pathname,
    alternatePathname,
  });
}

const staticRoutes: ResolvedRoute[] = [
  { kind: "home" },
  { kind: "about" },
  { kind: "services" },
  { kind: "projects" },
  { kind: "serviceArea" },
  { kind: "contact" },
  ...publishedServices.map((service) => ({ kind: "service" as const, serviceId: service.id })),
  ...publishedProjects.map((project) => ({ kind: "project" as const, projectId: project.id })),
];

export function staticParams() {
  return locales.flatMap((lang) =>
    staticRoutes
      .filter((route) => route.kind !== "home")
      .map((route) => ({
        lang,
        slug: pathFor(lang, route).split("/").filter(Boolean).slice(1),
      })),
  );
}
