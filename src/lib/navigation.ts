import { publishedServices } from "@/content/catalog";
import { t } from "@/content/copy";
import { publishedProjects } from "@/content/projects";
import { site, type Locale } from "@/content/site";
import {
  aboutPath,
  alternateTable,
  contactPath,
  homePath,
  projectPath,
  projectsPath,
  serviceAreaPath,
  servicePath,
  servicesPath,
  type ResolvedRoute,
} from "@/lib/paths";

export type HeaderModel = {
  locale: Locale;
  homeHref: string;
  slogan: string;
  links: { id: string; href: string; label: string }[];
  serviceLinks: { href: string; label: string }[];
  allServices: { href: string; label: string };
  servicesMenuLabel: string;
  alternates: { en: string; es: string }[];
  contact: { en: string; es: string };
  projects: { en: string; es: string };
  ctaHref: string;
  ctaLabel: string;
  callLabel: string;
  callName: string;
  textLabel: string;
  openMenu: string;
  closeMenu: string;
  menuLabel: string;
  languageLabel: string;
  enName: string;
  esName: string;
};

export function headerModel(locale: Locale): HeaderModel {
  const d = t(locale);
  return {
    locale,
    homeHref: homePath(locale),
    slogan: site.slogan[locale],
    links: [
      { id: "home", href: homePath(locale), label: d.nav.home },
      { id: "about", href: aboutPath(locale), label: d.nav.about },
      { id: "services", href: servicesPath(locale), label: d.nav.services },
      { id: "projects", href: projectsPath(locale), label: d.nav.projects },
      { id: "serviceArea", href: serviceAreaPath(locale), label: d.nav.serviceArea },
      { id: "contact", href: contactPath(locale), label: d.nav.contact },
    ],
    serviceLinks: publishedServices.map((service) => ({
      href: servicePath(locale, service.id),
      label: service.nav[locale],
    })),
    allServices: { href: servicesPath(locale), label: d.nav.allServices },
    servicesMenuLabel: d.nav.services,
    alternates: alternateTable(),
    contact: { en: contactPath("en"), es: contactPath("es") },
    projects: { en: projectsPath("en"), es: projectsPath("es") },
    ctaHref: contactPath(locale),
    ctaLabel: d.headerCta,
    callLabel: d.call,
    callName: d.callName,
    textLabel: d.text,
    openMenu: d.openMenu,
    closeMenu: d.closeMenu,
    menuLabel: d.nav.menu,
    languageLabel: d.language.label,
    enName: locale === "en" ? d.language.enCurrent : d.language.enSwitch,
    esName: locale === "es" ? d.language.esCurrent : d.language.esSwitch,
  };
}

export function breadcrumbItems(locale: Locale, route: ResolvedRoute) {
  const d = t(locale);
  const items = [{ name: d.nav.home, path: homePath(locale) }];

  if (route.kind === "about") items.push({ name: d.nav.about, path: aboutPath(locale) });
  if (route.kind === "services") items.push({ name: d.nav.services, path: servicesPath(locale) });
  if (route.kind === "service") {
    const service = publishedServices.find((item) => item.id === route.serviceId);
    items.push({ name: d.nav.services, path: servicesPath(locale) });
    if (service) items.push({ name: service.nav[locale], path: servicePath(locale, service.id) });
  }
  if (route.kind === "projects") items.push({ name: d.nav.projects, path: projectsPath(locale) });
  if (route.kind === "project") {
    const project = publishedProjects.find((item) => item.id === route.projectId);
    items.push({ name: d.nav.projects, path: projectsPath(locale) });
    if (project) items.push({ name: project.title[locale], path: projectPath(locale, project.id) });
  }
  if (route.kind === "serviceArea") {
    items.push({ name: d.nav.serviceArea, path: serviceAreaPath(locale) });
  }
  if (route.kind === "contact") items.push({ name: d.nav.contact, path: contactPath(locale) });

  return items;
}
