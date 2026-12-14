import { t } from "@/content/copy";
import type { Locale } from "@/content/site";
import { breadcrumbItems } from "@/lib/navigation";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";

export function ServiceAreaPage({ locale }: { locale: Locale }) {
  const d = t(locale);
  const regions = [
    { name: "Massachusetts", label: d.area.primaryLabel, body: d.area.maBody },
    { name: "New Hampshire", label: d.area.consultLabel, body: d.area.nhBody },
    { name: "Maine", label: d.area.consultLabel, body: d.area.meBody },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={breadcrumbItems(locale, { kind: "serviceArea" })}
        eyebrow={d.area.eyebrow}
        title={d.area.title}
        lede={d.area.lede}
      />
      <section className="section section-white">
        <div className="wrap">
          <ul className="region-cards">
            {regions.map((region) => (
              <li key={region.name}>
                <p className="eyebrow">
                  <Icon name="geo-alt" />
                  {region.label}
                </p>
                <h2>{region.name}</h2>
                <p>{region.body}</p>
              </li>
            ))}
            <li>
              <h2>{d.area.otherLabel}</h2>
              <p>{d.area.otherBody}</p>
            </li>
          </ul>
          <p className="note">{d.area.citiesNote}</p>
          <div className="panel ask-panel">
            <h2>{d.area.ask}</h2>
            <p>{d.area.askBody}</p>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
