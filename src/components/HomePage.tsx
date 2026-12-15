import Image from "next/image";
import Link from "next/link";
import { publishedServices } from "@/content/catalog";
import { t } from "@/content/copy";
import { publishedProjects } from "@/content/projects";
import { serviceCopy } from "@/content/service-copy";
import { heroImage, serviceImages } from "@/content/images";
import type { Locale } from "@/content/site";
import {
  aboutPath,
  contactPath,
  projectPath,
  serviceAreaPath,
  servicePath,
  servicesPath,
} from "@/lib/paths";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";

export function HomePage({ locale }: { locale: Locale }) {
  const d = t(locale);
  const services = publishedServices;

  return (
    <>
      <section className="hero-banner">
        <div className="hero-banner-media" aria-hidden="true">
          <Image
            src={heroImage.src}
            alt=""
            width={heroImage.width}
            height={heroImage.height}
            priority
            sizes="100vw"
            className="hero-banner-image"
          />
        </div>
        <div className="hero-banner-overlay" aria-hidden="true" />
        <div className="wrap hero-banner-content">
          <p className="eyebrow hero-eyebrow">{d.hero.eyebrow}</p>
          <h1 className="hero-title">
            <span>{d.hero.titleLine1}</span>
            <span>{d.hero.titleLine2}</span>
          </h1>
          <p className="hero-support">{d.hero.support}</p>
          <ul className="hero-badges">
            <li>
              <Icon name="check-circle" />
              {d.hero.badgeFree}
            </li>
            <li>
              <Icon name="shield-check" />
              {d.hero.badgeInsured}
            </li>
          </ul>
          <div className="hero-actions">
            <Link className="btn btn-primary" href={contactPath(locale)}>
              {d.hero.primary}
            </Link>
            <Link className="btn btn-ghost" href={servicesPath(locale)}>
              {d.hero.secondary}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="wrap">
          <div className="section-head section-head-center">
            <h2>{d.home.servicesTitle}</h2>
            <p>{d.home.servicesLead}</p>
          </div>
          <ul className="service-grid">
            {services.map((service) => {
              const copy = serviceCopy[service.id];
              const image = serviceImages[service.id];
              return (
                <li key={service.id} className="service-card">
                  <Link href={servicePath(locale, service.id)} className="service-card-link">
                    <div className="service-card-media">
                      {image ? (
                        <Image
                          src={image.src}
                          alt={image.alt[locale]}
                          width={image.width}
                          height={image.height}
                          sizes="(max-width: 980px) 100vw, 360px"
                        />
                      ) : (
                        <Icon name={service.icon} />
                      )}
                    </div>
                    <div className="service-card-body">
                      <h3>{service.nav[locale]}</h3>
                      <p>{copy.card[locale]}</p>
                      <span className="text-link">
                        {copy.cardLink[locale]}
                        <Icon name="arrow-up-right" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section section-navy">
        <div className="wrap">
          <div className="section-head section-head-center section-head-light">
            <h2>{d.home.processTitle}</h2>
            <p>{d.home.processLead}</p>
          </div>
          <ol className="process-grid">
            {d.home.process.map((step, index) => (
              <li key={step.title} className="process-card">
                <span className="process-number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head section-head-center">
            <h2>{d.home.benefitsTitle}</h2>
          </div>
          <ul className="benefit-grid">
            {d.home.benefits.map((item) => (
              <li key={item.title} className="benefit-card">
                <span className="benefit-icon" aria-hidden="true">
                  <Icon name="check-lg" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {publishedProjects.length > 0 ? (
        <section className="section section-surface">
          <div className="wrap">
            <div className="section-head section-head-center">
              <h2>{d.projects.title}</h2>
              <p>{d.projects.listLead}</p>
            </div>
            <ul className="cards cards-3">
              {publishedProjects.map((project) => (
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

      <section className="section">
        <div className="wrap company-contact">
          <div>
            <p className="eyebrow">{d.home.aboutEyebrow}</p>
            <h2>{d.home.aboutTitle}</h2>
            <p>{d.home.aboutBody}</p>
            <Link className="text-link" href={aboutPath(locale)}>
              {d.home.aboutLink}
              <Icon name="arrow-up-right" />
            </Link>
          </div>
          <div className="contact-panel">
            <h3>{d.home.contactTitle}</h3>
            <p>{d.home.contactLead}</p>
            <Link className="btn btn-primary" href={contactPath(locale)}>
              {d.hero.primary}
            </Link>
            <Link className="text-link" href={serviceAreaPath(locale)}>
              {d.home.areaLink}
              <Icon name="arrow-up-right" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} title={d.home.ctaTitle} lead={d.home.ctaLead} />
    </>
  );
}
