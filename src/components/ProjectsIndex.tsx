import Image from "next/image";
import Link from "next/link";
import { publishedServices } from "@/content/catalog";
import { t } from "@/content/copy";
import { publishedProjects } from "@/content/projects";
import { site, type Locale } from "@/content/site";
import { breadcrumbItems } from "@/lib/navigation";
import { projectPath, projectsPath } from "@/lib/paths";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";

export function ProjectsIndex({
  locale,
  serviceId,
}: {
  locale: Locale;
  serviceId?: string;
}) {
  const d = t(locale);
  const active = serviceId && publishedProjects.some((project) => project.serviceIds.includes(serviceId))
    ? serviceId
    : undefined;
  const visible = active
    ? publishedProjects.filter((project) => project.serviceIds.includes(active))
    : publishedProjects;
  const usedServices = publishedServices.filter((service) =>
    publishedProjects.some((project) => project.serviceIds.includes(service.id)),
  );

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={breadcrumbItems(locale, { kind: "projects" })}
        eyebrow={d.projects.eyebrow}
        title={d.projects.title}
        lede={publishedProjects.length > 0 ? d.projects.listLead : d.projects.emptyLead}
      />
      <section className="section section-white">
        <div className="wrap">
          {publishedProjects.length === 0 ? (
            <div className="panel empty-state">
              <p>{d.projects.emptyBody}</p>
              <a className="btn btn-secondary" href={site.instagram} target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" />
                {d.projects.instagram}
              </a>
            </div>
          ) : (
            <>
              {usedServices.length > 1 ? (
                <nav className="filters" aria-label={d.projects.filterLabel}>
                  <Link href={projectsPath(locale)} aria-current={active ? undefined : "page"}>
                    {d.projects.all}
                  </Link>
                  {usedServices.map((service) => (
                    <Link
                      key={service.id}
                      href={`${projectsPath(locale)}?service=${service.id}`}
                      aria-current={active === service.id ? "page" : undefined}
                    >
                      {service.nav[locale]}
                    </Link>
                  ))}
                </nav>
              ) : null}
              {visible.length === 0 ? (
                <div className="panel">
                  <p>{d.projects.emptyFilter}</p>
                  <Link href={projectsPath(locale)}>{d.projects.clearFilter}</Link>
                </div>
              ) : (
                <ul className="cards cards-3">
                  {visible.map((project) => (
                    <li key={project.id} className="card">
                      {project.images[0] ? (
                        <div className="card-media">
                          <Image
                            src={project.images[0].src}
                            alt={project.images[0].alt[locale]}
                            width={project.images[0].width}
                            height={project.images[0].height}
                            sizes="(max-width: 980px) 100vw, 360px"
                          />
                        </div>
                      ) : null}
                      <div className="card-body">
                        <p className="eyebrow">{project.paintingType[locale]}</p>
                        <h2>{project.title[locale]}</h2>
                        <p>{project.summary[locale]}</p>
                        {project.city ? (
                          <p className="meta-line">
                            <Icon name="geo-alt" />
                            {project.city}
                          </p>
                        ) : null}
                        <Link className="text-link" href={projectPath(locale, project.id)}>
                          {d.projects.viewProject}
                          <Icon name="arrow-up-right" />
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
