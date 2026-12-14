import type { Locale } from "@/content/site";

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
};

export type Project = {
  id: string;
  published: boolean;
  /** Stable service ids from the catalog. */
  serviceIds: string[];
  /** City name only when the client has authorized publishing it. */
  city?: string;
  slugs: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  paintingType: Record<Locale, string>;
  images: ProjectImage[];
  /** Before and after must be the same project. Omit unless both exist. */
  comparison?: {
    before: ProjectImage;
    after: ProjectImage;
  };
};

/**
 * Temporary project records use files in /public/images.
 * Replace those files later, or edit this list when real photos are approved.
 */
export const projects: Project[] = [
  {
    id: "temporary-interior",
    published: true,
    serviceIds: ["interior-painting"],
    slugs: { en: "temporary-interior", es: "interior-temporal" },
    title: { en: "Temporary interior example", es: "Ejemplo temporal de interior" },
    summary: {
      en: "Placeholder photos for the layout. Replace the files in the images folder when the final photos are ready.",
      es: "Fotos provisionales para el diseño. Sustituya los archivos de la carpeta de imágenes cuando las fotos finales estén listas.",
    },
    paintingType: { en: "Interior painting", es: "Pintura interior" },
    images: [
      {
        src: "/images/project-bedroom.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Temporary image of a painted bedroom.",
          es: "Imagen temporal de un dormitorio pintado.",
        },
      },
      {
        src: "/images/project-interior-after.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Temporary image of a finished interior.",
          es: "Imagen temporal de un interior terminado.",
        },
      },
    ],
    comparison: {
      before: {
        src: "/images/project-interior-before.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Temporary before image of an interior room.",
          es: "Imagen temporal del antes de un ambiente interior.",
        },
      },
      after: {
        src: "/images/project-interior-after.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Temporary after image of an interior room.",
          es: "Imagen temporal del después de un ambiente interior.",
        },
      },
    },
  },
  {
    id: "temporary-exterior",
    published: true,
    serviceIds: ["exterior-painting"],
    slugs: { en: "temporary-exterior", es: "exterior-temporal" },
    title: { en: "Temporary exterior example", es: "Ejemplo temporal de exterior" },
    summary: {
      en: "Placeholder photo for an exterior painting layout. Replace the file in the images folder later.",
      es: "Foto provisional para el diseño de pintura exterior. Sustituya el archivo de la carpeta de imágenes más adelante.",
    },
    paintingType: { en: "Exterior painting", es: "Pintura exterior" },
    images: [
      {
        src: "/images/project-facade.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Temporary image of a painted house facade.",
          es: "Imagen temporal de una fachada pintada.",
        },
      },
    ],
  },
  {
    id: "temporary-cabinets",
    published: true,
    serviceIds: ["cabinet-painting"],
    slugs: { en: "temporary-cabinets", es: "gabinetes-temporales" },
    title: { en: "Temporary cabinet example", es: "Ejemplo temporal de gabinetes" },
    summary: {
      en: "Placeholder photo for a cabinet painting layout. Replace the file in the images folder later.",
      es: "Foto provisional para el diseño de pintura de gabinetes. Sustituya el archivo de la carpeta de imágenes más adelante.",
    },
    paintingType: { en: "Cabinet painting", es: "Pintura de gabinetes" },
    images: [
      {
        src: "/images/project-cabinets.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Temporary image of painted kitchen cabinets.",
          es: "Imagen temporal de gabinetes de cocina pintados.",
        },
      },
    ],
  },
];

export const publishedProjects = projects.filter((project) => project.published);

export function getProjectBySlug(locale: Locale, slug: string) {
  return publishedProjects.find((project) => project.slugs[locale] === slug);
}
