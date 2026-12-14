import Image from "next/image";
import Link from "next/link";
import { getService } from "@/content/catalog";
import { t } from "@/content/copy";
import { publishedProjects } from "@/content/projects";
import { serviceImages } from "@/content/images";
import { serviceCopy } from "@/content/service-copy";
import type { Locale } from "@/content/site";
import { breadcrumbItems } from "@/lib/navigation";
import { projectPath } from "@/lib/paths";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { notFound } from "next/navigation";

export function ServiceDetail({ locale, serviceId }: { locale: Locale; serviceId: string }) {
  const service = getService(serviceId);
  const copy = serviceCopy[serviceId];
  if (!service || !copy) notFound();

  const d = t(locale);
  const related = publishedProjects.filter((project) => project.serviceIds.includes(serviceId));

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={breadcrumbItems(locale, { kind: "service", serviceId })}
        eyebrow={d.nav.services}
        title={service.nav[locale]}
        lede={copy.lede[locale]}
      />
      <section className="section section-white">
        <div className="wrap service-layout">
          <div className="prose">
            {serviceImages[service.id] ? (
              <figure className="service-photo">
                <Image
                  src={serviceImages[service.id].src}
                  alt={serviceImages[service.id].alt[locale]}
                  width={serviceImages[service.id].width}
                  height={serviceImages[service.id].height}
                  sizes="(max-width: 800px) 100vw, 640px"
                />
              </figure>
            ) : null}
            {service.corePainting ? (
              <p className="audience">
                <span>
                  <Icon name="house-door" />
                  {d.residential}
                </span>
                <span>
                  <Icon name="buildings" />
                  {d.commercial}
                </span>
              </p>
            ) : null}
            {copy.paragraphs[locale].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="stack">
            <div className="panel">
              <h2>{d.serviceUi.applications}</h2>
              <ul className="checklist">
                {copy.applications[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <h2>{d.serviceUi.estimate}</h2>
              <ul className="checklist">
                {copy.estimatePoints[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      {copy.faqs.length > 0 ? (
        <section className="section">
          <div className="wrap">
            <h2>{d.serviceUi.questions}</h2>
            <div className="faq">
              {copy.faqs.map((item) => (
                <article key={item.q.en}>
                  <h3>{item.q[locale]}</h3>
                  <p>{item.a[locale]}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {related.length > 0 ? (
        <section className="section section-ice">
          <div className="wrap">
            <h2>{d.serviceUi.related}</h2>
            <ul className="cards cards-3">
              {related.map((project) => (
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
                    <h3>{project.title[locale]}</h3>
                    <p>{project.summary[locale]}</p>
                    <Link className="text-link" href={projectPath(locale, project.id)}>
                      {d.projects.viewProject}
                      <Icon name="arrow-up-right" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <CtaBand locale={locale} serviceId={service.id} buttonLabel={copy.cta[locale]} />
    </>
  );
}
