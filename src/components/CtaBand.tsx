import Link from "next/link";
import { t } from "@/content/copy";
import type { Locale } from "@/content/site";
import { contactPath } from "@/lib/paths";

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
          <Link className="btn btn-primary" href={contactPath(locale, serviceId)} prefetch>
            {buttonLabel ?? d.hero.primary}
          </Link>
        </div>
      </div>
    </section>
  );
}
