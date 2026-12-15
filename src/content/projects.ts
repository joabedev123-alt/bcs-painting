import type { Locale } from "@/content/site";
import { folders, projectImage, type MediaImage } from "@/content/media";

export type ProjectImage = MediaImage;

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

const ab = folders.ab;
const cd = folders.cd;
const ef = folders.ef;
const gh = folders.gh;
const ij = folders.ij;
const kl = folders.kl;

/**
 * Real before/after jobs from /public/images.
 * Folder names mark which letter is before and which is after.
 */
export const projects: Project[] = [
  {
    id: "exterior-slate-blue",
    published: true,
    serviceIds: ["exterior-painting"],
    slugs: { en: "exterior-slate-blue", es: "exterior-azul-pizarra" },
    title: {
      en: "Colonial exterior in slate blue",
      es: "Exterior colonial en azul pizarra",
    },
    summary: {
      en: "Full exterior painting with slate-blue siding, crisp white trim, and a red front door.",
      es: "Pintura exterior completa con revestimiento azul pizarra, molduras blancas y puerta roja.",
    },
    paintingType: { en: "Exterior painting", es: "Pintura exterior" },
    images: [
      projectImage(ab, "casa b03.jpeg", 1600, 1200, {
        en: "Finished colonial exterior after painting.",
        es: "Exterior colonial terminado después de la pintura.",
      }),
      projectImage(ab, "casa b01.jpeg", 1200, 1600, {
        en: "Red front door with white pediment trim after painting.",
        es: "Puerta roja con frontón blanco después de la pintura.",
      }),
      projectImage(ab, "casa b05.jpeg", 1600, 1200, {
        en: "Slate-blue siding and white trim after exterior painting.",
        es: "Revestimiento azul pizarra y molduras blancas después de la pintura exterior.",
      }),
      projectImage(ab, "casa b06.jpeg", 1600, 1200, {
        en: "Finished facade detail after exterior painting.",
        es: "Detalle de fachada terminada después de la pintura exterior.",
      }),
      projectImage(ab, "casa b13.jpeg", 1600, 1200, {
        en: "Completed exterior elevation after painting.",
        es: "Elevación exterior terminada después de la pintura.",
      }),
      projectImage(ab, "casa b15.jpeg", 1600, 1200, {
        en: "Finished exterior corner after painting.",
        es: "Esquina exterior terminada después de la pintura.",
      }),
      projectImage(ab, "casa a02.jpeg", 1200, 1600, {
        en: "Colonial home before exterior painting.",
        es: "Vivienda colonial antes de la pintura exterior.",
      }),
      projectImage(ab, "casa a10.jpeg", 1600, 1200, {
        en: "Exterior surfaces before painting.",
        es: "Superficies exteriores antes de la pintura.",
      }),
    ],
    comparison: {
      before: projectImage(ab, "casa a02.jpeg", 1200, 1600, {
        en: "Before: weathered colonial exterior.",
        es: "Antes: exterior colonial desgastado.",
      }),
      after: projectImage(ab, "casa b01.jpeg", 1200, 1600, {
        en: "After: slate-blue exterior with red door.",
        es: "Después: exterior azul pizarra con puerta roja.",
      }),
    },
  },
  {
    id: "exterior-deep-blue",
    published: true,
    serviceIds: ["exterior-painting"],
    slugs: { en: "exterior-deep-blue", es: "exterior-azul-profundo" },
    title: {
      en: "Two-story exterior in deep blue",
      es: "Exterior de dos pisos en azul profundo",
    },
    summary: {
      en: "Exterior painting that refreshed a faded facade with a solid deep-blue finish and white trim.",
      es: "Pintura exterior que renovó una fachada desgastada con un acabado azul profundo y molduras blancas.",
    },
    paintingType: { en: "Exterior painting", es: "Pintura exterior" },
    images: [
      projectImage(cd, "casa d 01.jpeg", 1200, 1600, {
        en: "Deep-blue facade after exterior painting.",
        es: "Fachada azul profunda después de la pintura exterior.",
      }),
      projectImage(cd, "casa d 02.jpeg", 1200, 1600, {
        en: "Finished front elevation after painting.",
        es: "Elevación frontal terminada después de la pintura.",
      }),
      projectImage(cd, "casa d 05.jpeg", 1200, 1600, {
        en: "Completed exterior after painting.",
        es: "Exterior terminado después de la pintura.",
      }),
      projectImage(cd, "casa d 06.jpeg", 1200, 1600, {
        en: "Deep-blue exterior detail after painting.",
        es: "Detalle del exterior azul profundo después de la pintura.",
      }),
      projectImage(cd, "casa c01.jpeg", 1200, 1600, {
        en: "Faded exterior before painting.",
        es: "Exterior desgastado antes de la pintura.",
      }),
      projectImage(cd, "casa c02.jpeg", 1600, 1200, {
        en: "Side elevation before exterior painting.",
        es: "Elevación lateral antes de la pintura exterior.",
      }),
    ],
    comparison: {
      before: projectImage(cd, "casa c01.jpeg", 1200, 1600, {
        en: "Before: faded beige exterior with surface repairs.",
        es: "Antes: exterior beige desgastado con reparaciones.",
      }),
      after: projectImage(cd, "casa d 01.jpeg", 1200, 1600, {
        en: "After: deep-blue exterior finish.",
        es: "Después: acabado exterior azul profundo.",
      }),
    },
  },
  {
    id: "kitchen-cabinets-greige",
    published: true,
    serviceIds: ["cabinet-painting", "interior-painting"],
    slugs: { en: "kitchen-cabinets-greige", es: "gabinetes-cocina-gris-claro" },
    title: {
      en: "Kitchen cabinets in soft greige",
      es: "Gabinetes de cocina en gris claro",
    },
    summary: {
      en: "Cabinet painting with careful prep, protected floors, and a soft greige finish throughout the kitchen.",
      es: "Pintura de gabinetes con preparación cuidadosa, pisos protegidos y un acabado gris claro en toda la cocina.",
    },
    paintingType: { en: "Cabinet painting", es: "Pintura de gabinetes" },
    images: [
      projectImage(ef, "casa f 01.jpeg", 1600, 1200, {
        en: "Painted greige kitchen island after cabinet painting.",
        es: "Isla de cocina en gris claro después de pintar los gabinetes.",
      }),
      projectImage(ef, "casa f 02.jpeg", 1600, 1200, {
        en: "Finished kitchen cabinets after painting.",
        es: "Gabinetes de cocina terminados después de la pintura.",
      }),
      projectImage(ef, "casa f06.jpeg", 1600, 1200, {
        en: "Completed kitchen after cabinet painting.",
        es: "Cocina terminada después de la pintura de gabinetes.",
      }),
      projectImage(ef, "casa f 04.jpeg", 1600, 1200, {
        en: "Cabinet finish detail after painting.",
        es: "Detalle del acabado de gabinetes después de la pintura.",
      }),
      projectImage(ef, "casa e 01.jpeg", 1600, 1200, {
        en: "Kitchen cabinets masked and protected before painting.",
        es: "Gabinetes de cocina enmascarados y protegidos antes de pintar.",
      }),
      projectImage(ef, "casa e02.jpeg", 1600, 1200, {
        en: "Kitchen prep before cabinet painting.",
        es: "Preparación de la cocina antes de pintar los gabinetes.",
      }),
    ],
    comparison: {
      before: projectImage(ef, "casa e 01.jpeg", 1600, 1200, {
        en: "Before: kitchen prepared for cabinet painting.",
        es: "Antes: cocina preparada para pintar gabinetes.",
      }),
      after: projectImage(ef, "casa f 01.jpeg", 1600, 1200, {
        en: "After: soft greige painted cabinets.",
        es: "Después: gabinetes pintados en gris claro.",
      }),
    },
  },
  {
    id: "kitchen-cabinets-charcoal",
    published: true,
    serviceIds: ["cabinet-painting", "interior-painting"],
    slugs: { en: "kitchen-cabinets-charcoal", es: "gabinetes-cocina-carbon" },
    title: {
      en: "Kitchen cabinets in charcoal",
      es: "Gabinetes de cocina en carbón",
    },
    summary: {
      en: "Cabinet painting that transformed wood cabinets into a deep charcoal finish with protected counters and floors.",
      es: "Pintura de gabinetes que transformó muebles de madera en un acabado carbón profundo, con mesadas y pisos protegidos.",
    },
    paintingType: { en: "Cabinet painting", es: "Pintura de gabinetes" },
    images: [
      projectImage(gh, "casa h01.jpeg", 1600, 1200, {
        en: "Charcoal kitchen cabinets after painting.",
        es: "Gabinetes de cocina en carbón después de la pintura.",
      }),
      projectImage(gh, "casa h02.jpeg", 1600, 1200, {
        en: "Finished dark kitchen cabinets after painting.",
        es: "Gabinetes oscuros terminados después de la pintura.",
      }),
      projectImage(gh, "casa h03.jpeg", 1600, 1200, {
        en: "Kitchen island cabinets after painting.",
        es: "Gabinetes de la isla después de la pintura.",
      }),
      projectImage(gh, "casa h04.jpeg", 1600, 1200, {
        en: "Completed charcoal kitchen after cabinet painting.",
        es: "Cocina en carbón terminada después de pintar los gabinetes.",
      }),
      projectImage(gh, "casa h06.jpeg", 1600, 1200, {
        en: "Cabinet painting finish in the kitchen.",
        es: "Acabado de pintura de gabinetes en la cocina.",
      }),
      projectImage(gh, "casa g01.jpeg", 1200, 1600, {
        en: "Wood cabinets before painting.",
        es: "Gabinetes de madera antes de la pintura.",
      }),
      projectImage(gh, "casa g04.jpeg", 1600, 1200, {
        en: "Kitchen masked and protected before cabinet painting.",
        es: "Cocina enmascarada y protegida antes de pintar los gabinetes.",
      }),
    ],
    comparison: {
      before: projectImage(gh, "casa g01.jpeg", 1200, 1600, {
        en: "Before: natural wood kitchen cabinets.",
        es: "Antes: gabinetes de cocina en madera natural.",
      }),
      after: projectImage(gh, "casa h01.jpeg", 1600, 1200, {
        en: "After: charcoal painted kitchen cabinets.",
        es: "Después: gabinetes de cocina pintados en carbón.",
      }),
    },
  },
  {
    id: "exterior-charcoal-siding",
    published: true,
    serviceIds: ["exterior-painting"],
    slugs: { en: "exterior-charcoal-siding", es: "exterior-revestimiento-carbon" },
    title: {
      en: "Exterior in charcoal with white trim",
      es: "Exterior en carbón con molduras blancas",
    },
    summary: {
      en: "Exterior painting from sage green to charcoal siding, with windows masked during prep and bright white trim on the finish.",
      es: "Pintura exterior de verde salvia a revestimiento carbón, con ventanas protegidas en la preparación y molduras blancas en el acabado.",
    },
    paintingType: { en: "Exterior painting", es: "Pintura exterior" },
    images: [
      projectImage(ij, "casa j 01.jpeg", 1200, 1600, {
        en: "Charcoal exterior after painting.",
        es: "Exterior carbón después de la pintura.",
      }),
      projectImage(ij, "casa j 02.jpeg", 1600, 1200, {
        en: "Finished charcoal siding with white trim.",
        es: "Revestimiento carbón terminado con molduras blancas.",
      }),
      projectImage(ij, "casa j03.jpeg", 1600, 1200, {
        en: "Completed exterior elevation after painting.",
        es: "Elevación exterior terminada después de la pintura.",
      }),
      projectImage(ij, "casa j04.jpeg", 1600, 1200, {
        en: "Charcoal and white exterior after painting.",
        es: "Exterior carbón y blanco después de la pintura.",
      }),
      projectImage(ij, "casa j07.jpeg", 1600, 1200, {
        en: "Finished rear elevation after exterior painting.",
        es: "Elevación posterior terminada después de la pintura exterior.",
      }),
      projectImage(ij, "casa i 01.jpeg", 1600, 1200, {
        en: "Home exterior masked before painting.",
        es: "Exterior de la vivienda enmascarado antes de pintar.",
      }),
      projectImage(ij, "casa i 03.jpeg", 1600, 1200, {
        en: "Exterior prep before painting.",
        es: "Preparación exterior antes de la pintura.",
      }),
    ],
    comparison: {
      before: projectImage(ij, "casa i 01.jpeg", 1600, 1200, {
        en: "Before: sage-green exterior during prep.",
        es: "Antes: exterior verde salvia en preparación.",
      }),
      after: projectImage(ij, "casa j 02.jpeg", 1600, 1200, {
        en: "After: charcoal siding with white trim.",
        es: "Después: revestimiento carbón con molduras blancas.",
      }),
    },
  },
  {
    id: "exterior-white-shutters",
    published: true,
    serviceIds: ["exterior-painting"],
    slugs: { en: "exterior-white-shutters", es: "exterior-blanco-contraventanas" },
    title: {
      en: "White exterior with dark shutters",
      es: "Exterior blanco con contraventanas oscuras",
    },
    summary: {
      en: "Exterior painting that renewed peeling siding into a clean white finish with contrasting dark shutters and garage doors.",
      es: "Pintura exterior que renovó un revestimiento descascarado en un acabado blanco limpio con contraventanas y puertas de garaje oscuras.",
    },
    paintingType: { en: "Exterior painting", es: "Pintura exterior" },
    images: [
      projectImage(kl, "casa l 01.jpeg", 1600, 1200, {
        en: "White exterior with dark shutters after painting.",
        es: "Exterior blanco con contraventanas oscuras después de la pintura.",
      }),
      projectImage(kl, "casa l  02.jpeg", 1600, 1200, {
        en: "Finished white facade after exterior painting.",
        es: "Fachada blanca terminada después de la pintura exterior.",
      }),
      projectImage(kl, "casa l  04.jpeg", 1600, 1200, {
        en: "Completed exterior after painting.",
        es: "Exterior terminado después de la pintura.",
      }),
      projectImage(kl, "casa l  05.jpeg", 1600, 1200, {
        en: "White siding and dark garage doors after painting.",
        es: "Revestimiento blanco y puertas de garaje oscuras después de la pintura.",
      }),
      projectImage(kl, "casa l  09.jpeg", 1600, 1200, {
        en: "Finished exterior elevation after painting.",
        es: "Elevación exterior terminada después de la pintura.",
      }),
      projectImage(kl, "casa k 01.jpeg", 1600, 1200, {
        en: "Peeling exterior before painting.",
        es: "Exterior descascarado antes de la pintura.",
      }),
      projectImage(kl, "casa k  05.jpeg", 1600, 1200, {
        en: "Home exterior before painting.",
        es: "Exterior de la vivienda antes de la pintura.",
      }),
    ],
    comparison: {
      before: projectImage(kl, "casa k 01.jpeg", 1600, 1200, {
        en: "Before: peeling cream exterior.",
        es: "Antes: exterior crema descascarado.",
      }),
      after: projectImage(kl, "casa l 01.jpeg", 1600, 1200, {
        en: "After: white exterior with dark shutters.",
        es: "Después: exterior blanco con contraventanas oscuras.",
      }),
    },
  },
];

export const publishedProjects = projects.filter((project) => project.published);

export function getProjectBySlug(locale: Locale, slug: string) {
  return publishedProjects.find((project) => project.slugs[locale] === slug);
}
