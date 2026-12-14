import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { Locale } from "@/content/site";

export function PageHero({
  locale,
  crumbs,
  eyebrow,
  title,
  lede,
}: {
  locale: Locale;
  crumbs: { name: string; path: string }[];
  eyebrow: string;
  title: string;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-hero wrap">
      <Breadcrumbs locale={locale} items={crumbs} />
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
    </header>
  );
}
