import Link from "next/link";
import { t } from "@/content/copy";
import { site, type Locale } from "@/content/site";
import {
  aboutPath,
  contactPath,
  homePath,
  projectsPath,
  serviceAreaPath,
  servicesPath,
} from "@/lib/paths";
import { Icon } from "@/components/Icon";

export function Footer({ locale }: { locale: Locale }) {
  const d = t(locale);
  const links = [
    { href: homePath(locale), label: d.nav.home },
    { href: aboutPath(locale), label: d.nav.about },
    { href: servicesPath(locale), label: d.nav.services },
    { href: projectsPath(locale), label: d.nav.projects },
    { href: serviceAreaPath(locale), label: d.nav.serviceArea },
    { href: contactPath(locale), label: d.nav.contact },
  ];

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{site.name}</p>
          <p className="footer-slogan">{site.slogan[locale]}</p>
          <p className="footer-blurb">{d.footer.blurb}</p>
        </div>
        <nav aria-label={d.nav.menu}>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-contact">
          <a href={site.phoneTel}>
            <Icon name="telephone" />
            {site.phoneDisplay}
          </a>
          <a href={site.phoneSms}>
            <Icon name="chat-dots" />
            {d.text}
          </a>
          <a href={`mailto:${site.email}`}>
            <Icon name="envelope" />
            {site.email}
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            <Icon name="instagram" />
            {d.instagram}
          </a>
          <p>
            <Icon name="geo-alt" />
            {d.footer.area}
          </p>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>{d.footer.rights}</p>
        <p>
          {d.footer.by}{" "}
          <a href={site.credit.href} target="_blank" rel="noopener noreferrer">
            {site.credit.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
