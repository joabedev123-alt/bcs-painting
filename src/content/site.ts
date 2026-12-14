export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const site = {
  name: "BCS Painting And Services",
  shortName: "BCS Painting",
  slogan: {
    en: "Quality Builds Trust",
    es: "La calidad genera confianza",
  },
  phoneDisplay: "(978) 896-2861",
  phoneTel: "tel:+19788962861",
  phoneSms: "sms:+19788962861",
  email: "bcspaintingandservices@gmail.com",
  instagram: "https://www.instagram.com/bcspaintingservices/",
  credit: {
    name: "Camaly Digital",
    href: "https://camaly.com.br/",
  },
  regions: {
    primary: "Massachusetts",
    consultation: ["New Hampshire", "Maine"],
  },
} as const;

/**
 * Drop approved files in /public and set these paths.
 * Navbar prefers a clean logo. The original plaque can appear on About.
 * Leave null until the client supplies the files.
 */
export const brandAssets: {
  navbarLogo: { src: string; width: number; height: number } | null;
  originalLogo: {
    src: string;
    width: number;
    height: number;
    alt: Record<Locale, string>;
  } | null;
} = {
  navbarLogo: {
    src: "/brand/logo-navbar.png",
    width: 1296,
    height: 689,
  },
  originalLogo: {
    src: "/brand/logo-original.jpg",
    width: 1536,
    height: 1024,
    alt: {
      en: "BCS Painting And Services logo: navy BCS monogram, roof, blue brush stroke, and the line Quality Builds Trust.",
      es: "Logotipo de BCS Painting And Services: monograma BCS azul marino, techo, pincelada azul y la frase Quality Builds Trust.",
    },
  },
};
