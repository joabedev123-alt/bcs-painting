import { t } from "@/content/copy";
import { publishedProjects } from "@/content/projects";
import type { Locale } from "@/content/site";
import { breadcrumbItems } from "@/lib/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ProjectGallery } from "@/components/ProjectGallery";
import { notFound } from "next/navigation";
import Image from "next/image";

export function ProjectDetail({ locale, projectId }: { locale: Locale; projectId: string }) {
  const project = publishedProjects.find((item) => item.id === projectId);
  if (!project) notFound();
  const d = t(locale);
  const showGallery = project.images.length > 1 || Boolean(project.comparison);

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={breadcrumbItems(locale, { kind: "project", projectId })}
        eyebrow={d.projects.eyebrow}
        title={project.title[locale]}
        lede={project.summary[locale]}
      />
      <section className="section section-white">
        <div className="wrap project-layout">
          <dl className="facts">
            <div>
              <dt>{d.projects.paintingType}</dt>
              <dd>{project.paintingType[locale]}</dd>
            </div>
            {project.city ? (
              <div>
                <dt>{d.projects.location}</dt>
                <dd>{project.city}</dd>
              </div>
            ) : null}
          </dl>
          {showGallery ? (
            <ProjectGallery
              locale={locale}
              images={project.images}
              comparison={project.comparison}
              labels={d.projects}
            />
          ) : project.images[0] ? (
            <figure className="gallery-frame">
              <Image
                src={project.images[0].src}
                alt={project.images[0].alt[locale]}
                width={project.images[0].width}
                height={project.images[0].height}
                sizes="(max-width: 800px) 100vw, 960px"
                priority
              />
            </figure>
          ) : null}
        </div>
      </section>
      <CtaBand locale={locale} serviceId={project.serviceIds[0]} />
    </>
  );
}
