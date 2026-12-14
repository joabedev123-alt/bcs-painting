import Link from "next/link";
import { t } from "@/content/copy";
import { site, type Locale } from "@/content/site";
import { contactPath } from "@/lib/paths";
import { Icon } from "@/components/Icon";

export function CtaBand({
  locale,
  title,
  lead,
  serviceId,
  buttonLabel,
}: {
  locale: Locale;
  title?: string;
  lead?: string;
  serviceId?: string;
  buttonLabel?: string;
}) {
  const d = t(locale);
  return (
    <section className="cta-band">
      <div className="wrap cta-inner">
        <div>
          <h2>{title ?? d.cta.title}</h2>
          <p>{lead ?? d.cta.lead}</p>
        </div>
        <div className="cta-actions">
          <Link className="btn btn-light" href={contactPath(locale, serviceId)} prefetch>
            {buttonLabel ?? d.hero.primary}
          </Link>
          <div className="cta-channels">
            <a href={site.phoneTel}>
              <Icon name="telephone" />
              {d.call}
            </a>
            <a href={site.phoneSms}>
              <Icon name="chat-dots" />
              {d.text}
            </a>
            <a href={`mailto:${site.email}`}>
              <Icon name="envelope" />
              {d.emailLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
