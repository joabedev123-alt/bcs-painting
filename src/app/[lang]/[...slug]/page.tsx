import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isLocale } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { PageView, needsQuery } from "@/components/PageView";
import { breadcrumbItems } from "@/lib/navigation";
import { metadataFor, staticParams } from "@/lib/metadata";
import { resolveRoute } from "@/lib/paths";
import { breadcrumbJsonLd } from "@/lib/seo";

type RouteParams = { lang: string; slug: string[] };
type Query = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function generateStaticParams() {
  return staticParams();
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const route = resolveRoute(lang, slug);
  if (!route) return {};
  return metadataFor(lang, route);
}

async function Resolved({
  params,
  searchParams,
}: {
  params: Promise<RouteParams>;
  searchParams: Promise<Query>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const route = resolveRoute(lang, slug);
  if (!route || route.kind === "home") notFound();

  const serviceQuery = needsQuery(route) ? first((await searchParams).service) : undefined;

  return (
    <>
      <PageView locale={lang} route={route} serviceQuery={serviceQuery} />
      <JsonLd data={breadcrumbJsonLd(breadcrumbItems(lang, route))} />
    </>
  );
}

export default function Page(props: {
  params: Promise<RouteParams>;
  searchParams: Promise<Query>;
}) {
  return (
    <Suspense fallback={<div className="page-fallback" />}>
      <Resolved {...props} />
    </Suspense>
  );
}
