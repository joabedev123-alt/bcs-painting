import type { Locale } from "@/content/site";

export type ServiceGroup = "primary" | "complementary";

export type ServiceCatalogItem = {
  id: string;
  published: boolean;
  group: ServiceGroup;
  /** Bootstrap Icons name without the `bi-` prefix. */
  icon: string;
  corePainting: boolean;
  slugs: Record<Locale, string>;
  nav: Record<Locale, string>;
};

export const serviceCatalog: ServiceCatalogItem[] = [
  {
    id: "interior-painting",
    published: true,
    group: "primary",
    icon: "paint-bucket",
    corePainting: true,
    slugs: { en: "interior-painting", es: "pintura-interior" },
    nav: { en: "Interior Painting", es: "Pintura interior" },
  },
  {
    id: "exterior-painting",
    published: true,
    group: "primary",
    icon: "house-door",
    corePainting: true,
    slugs: { en: "exterior-painting", es: "pintura-exterior" },
    nav: { en: "Exterior Painting", es: "Pintura exterior" },
  },
  {
    id: "cabinet-painting",
    published: true,
    group: "primary",
    icon: "layout-three-columns",
    corePainting: true,
    slugs: { en: "cabinet-painting", es: "pintura-de-gabinetes" },
    nav: { en: "Cabinet Painting", es: "Pintura de gabinetes" },
  },
  {
    id: "power-washing",
    published: true,
    group: "complementary",
    icon: "droplet",
    corePainting: false,
    slugs: { en: "power-washing", es: "lavado-a-presion" },
    nav: { en: "Power Washing", es: "Lavado a presión" },
  },
  {
    id: "demolition",
    published: true,
    group: "complementary",
    icon: "tools",
    corePainting: false,
    slugs: { en: "demolition", es: "demolicion" },
    nav: { en: "Demolition", es: "Demolición" },
  },
];

export const publishedServices = serviceCatalog.filter((item) => item.published);

export function getService(id: string) {
  return publishedServices.find((item) => item.id === id);
}

export function resolveServiceId(value: string | undefined) {
  if (!value) return undefined;
  const match = publishedServices.find(
    (item) => item.id === value || item.slugs.en === value || item.slugs.es === value,
  );
  return match?.id;
}

export const segments = {
  about: { en: "about", es: "nosotros" },
  services: { en: "services", es: "servicios" },
  projects: { en: "projects", es: "proyectos" },
  serviceArea: { en: "service-area", es: "areas-de-servicio" },
  contact: { en: "contact", es: "contacto" },
} as const;
