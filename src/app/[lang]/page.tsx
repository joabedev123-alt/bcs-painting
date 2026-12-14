import { notFound } from "next/navigation";
import { isLocale } from "@/content/site";
import { HomePage } from "@/components/HomePage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbItems } from "@/lib/navigation";
import { metadataFor } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return metadataFor(lang, { kind: "home" });
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <HomePage locale={lang} />
      <JsonLd data={breadcrumbJsonLd(breadcrumbItems(lang, { kind: "home" }))} />
    </>
  );
}
