import { t } from "@/content/copy";
import { site, type Locale } from "@/content/site";
import { breadcrumbItems } from "@/lib/navigation";
import { LeadForm } from "@/components/LeadForm";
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

  return (
    <>
      <PageHero
        locale={locale}
        crumbs={breadcrumbItems(locale, { kind: "contact" })}
        eyebrow={d.contact.eyebrow}
        title={d.contact.title}
        lede={d.contact.lede}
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
                    {d.instagramLabel}
                    <strong>{d.instagramHandle}</strong>
                  </span>
                </a>
              </li>
            </ul>
          </aside>
          <div>
            <p className="form-intro">{d.contact.formLede}</p>
            <LeadForm
              key={initialServiceId ?? "none"}
              locale={locale}
              labels={d.form}
              initialServiceId={initialServiceId}
            />
          </div>
        </div>
      </section>
    </>
  );
}
