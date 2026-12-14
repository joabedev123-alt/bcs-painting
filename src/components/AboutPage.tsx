import Image from "next/image";
import { t } from "@/content/copy";
import { brandAssets, type Locale } from "@/content/site";
import type { ResolvedRoute } from "@/lib/paths";
import { breadcrumbItems } from "@/lib/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";

export function AboutPage({ locale }: { locale: Locale }) {
  const d = t(locale);
  const route: ResolvedRoute = { kind: "about" };
  const logo = brandAssets.originalLogo;

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={breadcrumbItems(locale, route)}
        eyebrow={d.about.eyebrow}
        title={d.about.title}
        lede={d.about.lede}
      />
      <section className="section section-white">
        <div className="wrap split">
          <div className="prose">
            {d.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="note">{d.about.note}</p>
            {logo ? (
              <figure className="logo-plate">
                <Image src={logo.src} width={logo.width} height={logo.height} alt={logo.alt[locale]} sizes="(max-width: 800px) 100vw, 520px" />
              </figure>
            ) : null}
          </div>
          <div className="panel">
            <h2>{d.about.checklistTitle}</h2>
            <ul className="checklist">
              {d.about.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
