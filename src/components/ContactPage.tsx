import { t } from "@/content/copy";
import { site, type Locale } from "@/content/site";
import { isMailConfigured } from "@/lib/mail";
import { breadcrumbItems } from "@/lib/navigation";
import { EstimateForm } from "@/components/EstimateForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";

export function ContactPage({
  locale,
  initialServiceId,
}: {
  locale: Locale;
  initialServiceId?: string;
}) {
  const d = t(locale);
  const formEnabled = isMailConfigured();

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={breadcrumbItems(locale, { kind: "contact" })}
        eyebrow={d.contact.eyebrow}
        title={d.contact.title}
        lede={formEnabled ? d.contact.lede : d.contact.directLede}
      />
      <section className="section section-white">
        <div className="wrap contact-grid">
          <aside className="contact-aside">
            <h2>{d.contact.channels}</h2>
            <ul className="channel-list">
              <li>
                <a href={site.phoneTel}>
                  <Icon name="telephone" />
                  <span>
                    {d.call}
                    <strong>{site.phoneDisplay}</strong>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.phoneSms}>
                  <Icon name="chat-dots" />
                  <span>
                    {d.text}
                    <strong>{site.phoneDisplay}</strong>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>
                  <Icon name="envelope" />
                  <span>
                    {d.emailLabel}
                    <strong>{site.email}</strong>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                  <Icon name="instagram" />
                  <span>
                    Instagram
                    <strong>{d.instagram}</strong>
                  </span>
                </a>
              </li>
            </ul>
            <h2>{d.contact.include}</h2>
            <ul className="checklist">
              {d.contact.includeItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
          <div>
            {formEnabled ? (
              <>
                <p className="form-intro">{d.contact.formLede}</p>
                <EstimateForm
                  key={initialServiceId ?? "none"}
                  locale={locale}
                  labels={d.form}
                  initialServiceId={initialServiceId}
                />
              </>
            ) : (
              <div className="panel direct-panel">
                <h2>{d.hero.primary}</h2>
                <p>{d.contact.directLede}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
