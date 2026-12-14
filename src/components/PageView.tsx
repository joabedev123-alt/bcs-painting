import { resolveServiceId } from "@/content/catalog";
import { publishedProjects } from "@/content/projects";
import type { Locale } from "@/content/site";
import type { ResolvedRoute } from "@/lib/paths";
import { AboutPage } from "@/components/AboutPage";
import { ContactPage } from "@/components/ContactPage";
import { ProjectDetail } from "@/components/ProjectDetail";
import { ProjectsIndex } from "@/components/ProjectsIndex";
import { ServiceAreaPage } from "@/components/ServiceAreaPage";
import { ServiceDetail } from "@/components/ServiceDetail";
import { ServicesIndex } from "@/components/ServicesIndex";

export function PageView({
  locale,
  route,
  serviceQuery,
}: {
  locale: Locale;
  route: ResolvedRoute;
  serviceQuery?: string;
}) {
  if (route.kind === "about") return <AboutPage locale={locale} />;
  if (route.kind === "services") return <ServicesIndex locale={locale} />;
  if (route.kind === "service") return <ServiceDetail locale={locale} serviceId={route.serviceId} />;
  if (route.kind === "projects") {
    return <ProjectsIndex locale={locale} serviceId={resolveServiceId(serviceQuery)} />;
  }
  if (route.kind === "project") return <ProjectDetail locale={locale} projectId={route.projectId} />;
  if (route.kind === "serviceArea") return <ServiceAreaPage locale={locale} />;
  if (route.kind === "contact") {
    return <ContactPage locale={locale} initialServiceId={resolveServiceId(serviceQuery)} />;
  }
  return null;
}

export function needsQuery(route: ResolvedRoute) {
  if (route.kind === "contact") return true;
  return route.kind === "projects" && publishedProjects.length > 0;
}
