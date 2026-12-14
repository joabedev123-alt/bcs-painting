"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { t } from "@/content/copy";
import { contactPath, homePath } from "@/lib/paths";

export default function NotFound() {
  const pathname = usePathname() || "/en";
  const locale = pathname.startsWith("/es") ? "es" : "en";
  const d = t(locale);

  return (
    <div className="page-hero wrap">
      <h1>{d.notFound.title}</h1>
      <p className="lede">{d.notFound.body}</p>
      <div className="hero-actions">
        <Link className="btn btn-primary" href={homePath(locale)}>
          {d.notFound.home}
        </Link>
        <Link className="btn btn-secondary" href={contactPath(locale)}>
          {d.notFound.contact}
        </Link>
      </div>
    </div>
  );
}
