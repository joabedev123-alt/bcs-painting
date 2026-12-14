"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState } from "react";
import { brandAssets, site, type Locale } from "@/content/site";
import type { HeaderModel } from "@/lib/navigation";
import { Icon } from "@/components/Icon";

function targetPath(pathname: string, locale: Locale, pairs: HeaderModel["alternates"]) {
  const found = pairs.find((pair) => pair.en === pathname || pair.es === pathname);
  if (found) return found[locale];
  return locale === "en" ? "/en" : "/es";
}

function withQuery(path: string, search: string, model: HeaderModel) {
  const params = new URLSearchParams(search);
  const service = params.get("service");
  if (!service) return path;
  const keep =
    path === model.contact.en ||
    path === model.contact.es ||
    path === model.projects.en ||
    path === model.projects.es;
  if (!keep) return path;
  return `${path}?service=${encodeURIComponent(service)}`;
}

function Flag({ locale }: { locale: Locale }) {
  if (locale === "en") {
    return (
      <svg className="lang-flag" viewBox="0 0 19 10" aria-hidden="true" focusable="false">
        <rect width="19" height="10" fill="#b22234" />
        <rect y="0.769" width="19" height="0.769" fill="#fff" />
        <rect y="2.308" width="19" height="0.769" fill="#fff" />
        <rect y="3.846" width="19" height="0.769" fill="#fff" />
        <rect y="5.385" width="19" height="0.769" fill="#fff" />
        <rect y="6.923" width="19" height="0.769" fill="#fff" />
        <rect y="8.462" width="19" height="0.769" fill="#fff" />
        <rect width="7.6" height="5.385" fill="#3c3b6e" />
        <g fill="#fff">
          <circle cx="1.2" cy="0.9" r="0.28" />
          <circle cx="2.7" cy="0.9" r="0.28" />
          <circle cx="4.2" cy="0.9" r="0.28" />
          <circle cx="5.7" cy="0.9" r="0.28" />
          <circle cx="1.95" cy="1.8" r="0.28" />
          <circle cx="3.45" cy="1.8" r="0.28" />
          <circle cx="4.95" cy="1.8" r="0.28" />
          <circle cx="6.45" cy="1.8" r="0.28" />
          <circle cx="1.2" cy="2.7" r="0.28" />
          <circle cx="2.7" cy="2.7" r="0.28" />
          <circle cx="4.2" cy="2.7" r="0.28" />
          <circle cx="5.7" cy="2.7" r="0.28" />
          <circle cx="1.95" cy="3.6" r="0.28" />
          <circle cx="3.45" cy="3.6" r="0.28" />
          <circle cx="4.95" cy="3.6" r="0.28" />
          <circle cx="6.45" cy="3.6" r="0.28" />
          <circle cx="1.2" cy="4.5" r="0.28" />
          <circle cx="2.7" cy="4.5" r="0.28" />
          <circle cx="4.2" cy="4.5" r="0.28" />
          <circle cx="5.7" cy="4.5" r="0.28" />
        </g>
      </svg>
    );
  }

  return (
    <svg className="lang-flag" viewBox="0 0 3 2" aria-hidden="true" focusable="false">
      <rect width="3" height="2" fill="#c60b1e" />
      <rect y="0.5" width="3" height="1" fill="#ffc400" />
      <rect x="0.42" y="0.72" width="0.28" height="0.56" rx="0.04" fill="#c60b1e" />
      <rect x="0.48" y="0.78" width="0.16" height="0.42" fill="#ffc400" />
    </svg>
  );
}

function LanguageLinks({
  model,
  search,
}: {
  model: HeaderModel;
  search: string;
}) {
  const pathname = usePathname();
  const enHref = withQuery(targetPath(pathname, "en", model.alternates), search, model);
  const esHref = withQuery(targetPath(pathname, "es", model.alternates), search, model);
  const current = model.locale;

  return (
    <nav className="lang" aria-label={model.languageLabel}>
      <Link
        href={enHref}
        hrefLang="en"
        lang="en"
        aria-current={current === "en" ? "true" : undefined}
        aria-label={model.enName}
        className={current === "en" ? "is-current" : undefined}
      >
        <Flag locale="en" />
      </Link>
      <Link
        href={esHref}
        hrefLang="es"
        lang="es"
        aria-current={current === "es" ? "true" : undefined}
        aria-label={model.esName}
        className={current === "es" ? "is-current" : undefined}
      >
        <Flag locale="es" />
      </Link>
    </nav>
  );
}

function LanguageLinksLive({ model }: { model: HeaderModel }) {
  const params = useSearchParams();
  return <LanguageLinks model={model} search={params.toString()} />;
}

function isCurrent(pathname: string, href: string, id: string) {
  if (id === "home") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({ model }: { model: HeaderModel }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const servicesId = useId();

  function closeMenu(returnFocus = false) {
    setMenuOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    firstMobileLinkRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen((open) => {
        if (open) menuButtonRef.current?.focus();
        return false;
      });
      setServicesOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
    <header className="site-header">
      <div className="header-inner">
        <Link href={model.homeHref} className="brand" aria-label={site.name}>
          {brandAssets.navbarLogo ? (
            <Image
              className="brand-logo"
              src={brandAssets.navbarLogo.src}
              width={brandAssets.navbarLogo.width}
              height={brandAssets.navbarLogo.height}
              alt=""
              sizes="160px"
              priority
            />
          ) : (
            <>
              <span className="brand-mark" aria-hidden="true">
                BCS
              </span>
              <span className="brand-text">
                <span className="brand-name">{site.name}</span>
                <span className="brand-slogan">{model.slogan}</span>
              </span>
            </>
          )}
        </Link>

        <nav className="desktop-nav" aria-label={model.menuLabel}>
          <ul>
            {model.links.map((link) =>
              link.id === "services" ? (
                <li key={link.id}>
                  <div
                    className="nav-services"
                    ref={servicesRef}
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                    onBlur={(event) => {
                      if (!servicesRef.current?.contains(event.relatedTarget as Node | null)) {
                        setServicesOpen(false);
                      }
                    }}
                  >
                    <Link
                      href={link.href}
                      aria-current={isCurrent(pathname, link.href, link.id) ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls={servicesId}
                      aria-label={model.servicesMenuLabel}
                      onClick={() => setServicesOpen((open) => !open)}
                    >
                      <Icon name="chevron-down" />
                    </button>
                    <ul id={servicesId} hidden={!servicesOpen}>
                      {model.serviceLinks.map((service) => (
                        <li key={service.href}>
                          <Link href={service.href} onClick={() => setServicesOpen(false)}>
                            {service.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link href={model.allServices.href} onClick={() => setServicesOpen(false)}>
                          {model.allServices.label}
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    aria-current={isCurrent(pathname, link.href, link.id) ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="header-actions">
          <Suspense fallback={<LanguageLinks model={model} search="" />}>
            <LanguageLinksLive model={model} />
          </Suspense>
          <a className="header-call" href={site.phoneTel} aria-label={model.callName}>
            <Icon name="telephone" />
            <span>{model.callLabel}</span>
          </a>
          <Link className="btn btn-primary header-cta" href={model.ctaHref}>
            {model.ctaLabel}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "x-lg" : "list"} />
            <span className="sr-only">{menuOpen ? model.closeMenu : model.openMenu}</span>
          </button>
        </div>
      </div>

      <div id={menuId} className="mobile-panel" hidden={!menuOpen}>
        <nav aria-label={model.menuLabel}>
          <ul>
            {model.links.map((link, index) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  ref={index === 0 ? firstMobileLinkRef : undefined}
                  aria-current={isCurrent(pathname, link.href, link.id) ? "page" : undefined}
                  onClick={() => closeMenu(false)}
                >
                  {link.label}
                </Link>
                {link.id === "services" ? (
                  <ul>
                    {model.serviceLinks.map((service) => (
                      <li key={service.href}>
                        <Link href={service.href} onClick={() => closeMenu(false)}>
                          {service.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>

      <nav className="mobile-bar" aria-label={model.ctaLabel}>
        <a href={site.phoneTel}>
          <Icon name="telephone" />
          {model.callLabel}
        </a>
        <a href={site.phoneSms}>
          <Icon name="chat-dots" />
          {model.textLabel}
        </a>
        <Link className="btn btn-primary" href={model.ctaHref}>
          {model.ctaLabel}
        </Link>
      </nav>
    </>
  );
}
