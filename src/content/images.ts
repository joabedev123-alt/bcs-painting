import type { Locale } from "@/content/site";
import { folders, mediaSrc } from "@/content/media";

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
};

function siteImage(
  folder: string,
  file: string,
  width: number,
  height: number,
  alt: Record<Locale, string>,
): SiteImage {
  return { src: mediaSrc("images", folder, file), width, height, alt };
}

/** Full-bleed home hero — finished exterior. */
export const heroImage: SiteImage = siteImage(
  folders.ab,
  "casa b03.jpeg",
  1600,
  1200,
  {
    en: "Finished exterior painting with crisp white trim on a Massachusetts home.",
    es: "Pintura exterior terminada con molduras blancas en una vivienda de Massachusetts.",
  },
);

/**
 * Service cards and detail pages use finished “after” photos from the
 * before/after folders in /public/images.
 */
export const serviceImages: Record<string, SiteImage> = {
  "interior-painting": siteImage(folders.ef, "casa f06.jpeg", 1600, 1200, {
    en: "Finished interior kitchen painting with light cabinets and clean walls.",
    es: "Pintura interior terminada en cocina con gabinetes claros y paredes limpias.",
  }),
  "exterior-painting": siteImage(folders.ab, "casa b05.jpeg", 1600, 1200, {
    en: "Finished exterior painting with slate-blue siding and white trim.",
    es: "Pintura exterior terminada con revestimiento azul pizarra y molduras blancas.",
  }),
  "cabinet-painting": siteImage(folders.ef, "casa f 01.jpeg", 1600, 1200, {
    en: "Freshly painted kitchen cabinets with a marble waterfall island.",
    es: "Gabinetes de cocina recién pintados con isla de mármol en cascada.",
  }),
  "power-washing": siteImage(folders.ab, "casa a02.jpeg", 1200, 1600, {
    en: "Exterior surface preparation on a colonial home before painting.",
    es: "Preparación de superficies exteriores en una vivienda colonial antes de pintar.",
  }),
  demolition: siteImage(folders.cd, "casa c01.jpeg", 1200, 1600, {
    en: "Exterior surface repairs and prep before a full paint finish.",
    es: "Reparaciones y preparación exterior antes de un acabado completo de pintura.",
  }),
};
