import type { Locale } from "@/content/site";

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
};

/**
 * Temporary files live in /public/images.
 * To replace one, keep the same filename or update the path here.
 */
export const serviceImages: Record<string, SiteImage> = {
  "interior-painting": {
    src: "/images/interior-painting.jpg",
    width: 1200,
    height: 900,
    alt: {
      en: "Temporary image of a painted interior room.",
      es: "Imagen temporal de un ambiente interior pintado.",
    },
  },
  "exterior-painting": {
    src: "/images/exterior-painting.jpg",
    width: 1200,
    height: 900,
    alt: {
      en: "Temporary image of a painted house exterior.",
      es: "Imagen temporal de una fachada pintada.",
    },
  },
  "cabinet-painting": {
    src: "/images/cabinet-painting.jpg",
    width: 1200,
    height: 900,
    alt: {
      en: "Temporary image of painted kitchen cabinets.",
      es: "Imagen temporal de gabinetes de cocina pintados.",
    },
  },
  "power-washing": {
    src: "/images/power-washing.jpg",
    width: 1200,
    height: 900,
    alt: {
      en: "Temporary image of an exterior wall being washed.",
      es: "Imagen temporal de una pared exterior en lavado.",
    },
  },
  demolition: {
    src: "/images/demolition.jpg",
    width: 1200,
    height: 900,
    alt: {
      en: "Temporary image of a room prepared for selective removal.",
      es: "Imagen temporal de un ambiente preparado para retiro selectivo.",
    },
  },
};
