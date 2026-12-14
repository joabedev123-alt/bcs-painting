import Image from "next/image";
import Link from "next/link";
import { publishedServices } from "@/content/catalog";
import { t } from "@/content/copy";
import { serviceImages } from "@/content/images";
import { serviceCopy } from "@/content/service-copy";
import type { Locale } from "@/content/site";
import { breadcrumbItems } from "@/lib/navigation";
import { servicePath, type ResolvedRoute } from "@/lib/paths";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";

export function ServicesIndex({ locale }: { locale: Locale }) {
  const d = t(locale);
  const route: ResolvedRoute = { kind: "services" };
  const primary = publishedServices.filter((service) => service.group === "primary");
  const extra = publishedServices.filter((service) => service.group === "complementary");

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={breadcrumbItems(locale, route)}
        eyebrow={d.servicesPage.eyebrow}
        title={d.servicesPage.title}
        lede={d.servicesPage.lede}
      />
      <section className="section section-white">
        <div className="wrap">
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
                    <h2>{service.nav[locale]}</h2>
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
      <section className="section section-ice">
        <div className="wrap">
          <div className="section-head">
            <h2>{d.servicesPage.extraTitle}</h2>
            <p>{d.servicesPage.extraLead}</p>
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
    </>
  );
}
