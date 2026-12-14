import Image from "next/image";
import Link from "next/link";
import { publishedServices } from "@/content/catalog";
import { t } from "@/content/copy";
import { publishedProjects } from "@/content/projects";
import { serviceCopy } from "@/content/service-copy";
import { serviceImages } from "@/content/images";
import { brandAssets, site, type Locale } from "@/content/site";
import { aboutPath, contactPath, projectPath, serviceAreaPath, servicePath, servicesPath } from "@/lib/paths";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";

export function HomePage({ locale }: { locale: Locale }) {
  const d = t(locale);
  const primary = publishedServices.filter((service) => service.group === "primary");
  const extra = publishedServices.filter((service) => service.group === "complementary");

  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">{d.hero.eyebrow}</p>
          <h1>{d.hero.title}</h1>
          <svg className="brush" viewBox="0 0 220 16" aria-hidden="true">
            <path
              d="M2 10c30-8 60-2 90-5 28-3 50 6 80 3 20-2 36-5 46-2"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
          <p className="lede">{d.hero.support}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href={contactPath(locale)}>
              {d.hero.primary}
            </Link>
            <Link className="btn btn-secondary" href={servicesPath(locale)}>
              {d.hero.secondary}
            </Link>
          </div>
          <p className="hero-phone">
            {d.hero.orCall}{" "}
            <a href={site.phoneTel}>{site.phoneDisplay}</a>
          </p>
        </div>
        {brandAssets.originalLogo ? (
          <figure className="hero-art">
            <Image
              src={brandAssets.originalLogo.src}
              alt={brandAssets.originalLogo.alt[locale]}
              width={brandAssets.originalLogo.width}
              height={brandAssets.originalLogo.height}
              priority
              sizes="(max-width: 860px) 100vw, 46vw"
            />
            <figcaption>{d.hero.artCaption}</figcaption>
          </figure>
        ) : null}
      </section>

      <section className="section section-white">
        <div className="wrap">
          <div className="section-head">
            <h2>{d.home.servicesTitle}</h2>
            <p>{d.home.servicesLead}</p>
          </div>
          <ul className="cards cards-3">
            {primary.map((service) => {
              const copy = serviceCopy[service.id];
              return (
                <li key={service.id} className="card">
                  <div className="card-media">
                    {serviceImages[service.id] ? (
                      <Image
                        src={serviceImages[service.id].src}
                        alt={serviceImages[service.id].alt[locale]}
                        width={serviceImages[service.id].width}
                        height={serviceImages[service.id].height}
                        sizes="(max-width: 980px) 100vw, 360px"
                      />
                    ) : (
                      <Icon name={service.icon} />
                    )}
                  </div>
                  <div className="card-body">
                    <h3>{service.nav[locale]}</h3>
                    <p>{copy.card[locale]}</p>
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
                    <Link className="text-link" href={servicePath(locale, service.id)}>
                      {copy.cardLink[locale]}
                      <Icon name="arrow-up-right" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {publishedProjects.length > 0 ? (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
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
        <div className="wrap split">
          <div>
            <p className="eyebrow">{d.home.aboutEyebrow}</p>
            <h2>{d.home.aboutTitle}</h2>
            <p>{d.home.aboutBody}</p>
            <Link className="text-link" href={aboutPath(locale)}>
              {d.home.aboutLink}
              <Icon name="arrow-up-right" />
            </Link>
          </div>
          <div className="panel">
            <h3>{d.home.checklistTitle}</h3>
            <ul className="checklist">
              {d.home.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-ice">
        <div className="wrap">
          <div className="section-head">
            <h2>{d.home.extraTitle}</h2>
            <p>{d.home.extraLead}</p>
          </div>
          <ul className="cards cards-2">
            {extra.map((service) => {
              const copy = serviceCopy[service.id];
              return (
                <li key={service.id} className="card">
                  <div className="card-media card-media-quiet">
                    {serviceImages[service.id] ? (
                      <Image
                        src={serviceImages[service.id].src}
                        alt={serviceImages[service.id].alt[locale]}
                        width={serviceImages[service.id].width}
                        height={serviceImages[service.id].height}
                        sizes="(max-width: 980px) 100vw, 520px"
                      />
                    ) : (
                      <Icon name={service.icon} />
                    )}
                  </div>
                  <div className="card-body">
                    <h3>{service.nav[locale]}</h3>
                    <p>{copy.card[locale]}</p>
                    <Link className="text-link" href={servicePath(locale, service.id)}>
                      {copy.cardLink[locale]}
                      <Icon name="arrow-up-right" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">{d.home.areaEyebrow}</p>
            <h2>{d.home.areaTitle}</h2>
            <p>{d.home.areaLead}</p>
            <Link className="text-link" href={serviceAreaPath(locale)}>
              {d.home.areaLink}
              <Icon name="arrow-up-right" />
            </Link>
          </div>
          <ul className="region-list">
            <li>
              <Icon name="geo-alt" />
              <div>
                <strong>Massachusetts</strong>
                <span>{d.area.primaryLabel}</span>
              </div>
            </li>
            <li>
              <Icon name="geo-alt" />
              <div>
                <strong>New Hampshire</strong>
                <span>{d.area.consultLabel}</span>
              </div>
            </li>
            <li>
              <Icon name="geo-alt" />
              <div>
                <strong>Maine</strong>
                <span>{d.area.consultLabel}</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand locale={locale} title={d.home.ctaTitle} lead={d.home.ctaLead} />
    </>
  );
}
