import type { Metadata, Viewport } from "next";
import { Barlow_Semi_Condensed, DM_Sans } from "next/font/google";
import "bootstrap-icons/font/bootstrap-icons.css";
import { t } from "@/content/copy";
import { isLocale, site } from "@/content/site";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { headerModel } from "@/lib/navigation";
import { businessJsonLd, getSiteUrl, robotsMetadata } from "@/lib/seo";
import "@/styles/site.css";

const display = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f7f4ed",
};

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "es" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "en";
  const description =
    locale === "en"
      ? "Residential and commercial painting in Massachusetts, including interior, exterior, and cabinet painting."
      : "Pintura residencial y comercial en Massachusetts, incluida la pintura interior, exterior y de gabinetes.";

  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: site.name,
      template: "%s | BCS Painting",
    },
    description,
    applicationName: site.name,
    robots: robotsMetadata(),
    openGraph: {
      siteName: site.name,
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) {
    return (
      <html lang="en">
        <body>
          <main id="content" className="wrap page-hero">
            <h1>Page not found</h1>
            <p>
              <a href="/en">Continue in English</a>
            </p>
            <p>
              <a href="/es">Continuar en español</a>
            </p>
          </main>
        </body>
      </html>
    );
  }
  const d = t(lang);

  return (
    <html lang={lang === "es" ? "es" : "en-US"} className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#content">
          {d.skip}
        </a>
        <Header model={headerModel(lang)} />
        <main id="content">{children}</main>
        <Footer locale={lang} />
        <JsonLd data={businessJsonLd(lang)} />
      </body>
    </html>
  );
}
