import { publishedServices, segments } from "@/content/catalog";
import { publishedProjects } from "@/content/projects";
import type { Locale } from "@/content/site";

export function localePath(locale: Locale, ...parts: string[]) {
  const tail = parts.filter(Boolean).join("/");
  return tail ? `/${locale}/${tail}` : `/${locale}`;
}

export function homePath(locale: Locale) {
  return localePath(locale);
}

export function aboutPath(locale: Locale) {
  return localePath(locale, segments.about[locale]);
}

export function servicesPath(locale: Locale) {
  return localePath(locale, segments.services[locale]);
}

export function servicePath(locale: Locale, serviceId: string) {
  const service = publishedServices.find((item) => item.id === serviceId);
  if (!service) return servicesPath(locale);
  return localePath(locale, segments.services[locale], service.slugs[locale]);
}

export function projectsPath(locale: Locale) {
  return localePath(locale, segments.projects[locale]);
}

export function projectPath(locale: Locale, projectId: string) {
  const project = publishedProjects.find((item) => item.id === projectId);
  if (!project) return projectsPath(locale);
  return localePath(locale, segments.projects[locale], project.slugs[locale]);
}

export function serviceAreaPath(locale: Locale) {
  return localePath(locale, segments.serviceArea[locale]);
}

export function contactPath(locale: Locale, serviceId?: string) {
  const base = localePath(locale, segments.contact[locale]);
  if (!serviceId) return base;
  return `${base}?service=${encodeURIComponent(serviceId)}`;
}

export type PageKind =
  | "home"
  | "about"
  | "services"
  | "service"
  | "projects"
  | "project"
  | "serviceArea"
  | "contact";

export type ResolvedRoute =
  | { kind: "home" }
  | { kind: "about" }
  | { kind: "services" }
  | { kind: "service"; serviceId: string }
  | { kind: "projects" }
  | { kind: "project"; projectId: string }
  | { kind: "serviceArea" }
  | { kind: "contact" };

export function resolveRoute(locale: Locale, slug: string[] | undefined): ResolvedRoute | null {
  const parts = slug ?? [];
  if (parts.length === 0) return { kind: "home" };

  const [first, second, extra] = parts;
  if (extra) return null;

  if (first === segments.about[locale] && !second) return { kind: "about" };
  if (first === segments.serviceArea[locale] && !second) return { kind: "serviceArea" };
  if (first === segments.contact[locale] && !second) return { kind: "contact" };

  if (first === segments.services[locale]) {
    if (!second) return { kind: "services" };
    const service = publishedServices.find((item) => item.slugs[locale] === second);
    return service ? { kind: "service", serviceId: service.id } : null;
  }

  if (first === segments.projects[locale]) {
    if (!second) return { kind: "projects" };
    const project = publishedProjects.find((item) => item.slugs[locale] === second);
    return project ? { kind: "project", projectId: project.id } : null;
  }

  return null;
}

export type AlternatePair = { en: string; es: string };

export function alternateTable(): AlternatePair[] {
  const pairs: AlternatePair[] = [
    { en: homePath("en"), es: homePath("es") },
    { en: aboutPath("en"), es: aboutPath("es") },
    { en: servicesPath("en"), es: servicesPath("es") },
    { en: projectsPath("en"), es: projectsPath("es") },
    { en: serviceAreaPath("en"), es: serviceAreaPath("es") },
    { en: contactPath("en"), es: contactPath("es") },
  ];

  for (const service of publishedServices) {
    pairs.push({
      en: servicePath("en", service.id),
      es: servicePath("es", service.id),
    });
  }

  for (const project of publishedProjects) {
    pairs.push({
      en: projectPath("en", project.id),
      es: projectPath("es", project.id),
    });
  }

  return pairs;
}

export function allIndexablePaths() {
  return alternateTable().flatMap((pair) => [pair.en, pair.es]);
}

export function counterpart(pathname: string, target: Locale) {
  const match = alternateTable().find((pair) => pair.en === pathname || pair.es === pathname);
  if (match) return match[target];
  return homePath(target);
}
