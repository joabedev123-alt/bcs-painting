import type { Locale } from "@/content/site";

export type MediaImage = {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
};

/** Build a public path. Leave spaces unencoded — next/image encodes once. */
export function mediaSrc(...parts: string[]) {
  return `/${parts.join("/")}`;
}

export function projectImage(
  folder: string,
  file: string,
  width: number,
  height: number,
  alt: Record<Locale, string>,
): MediaImage {
  return {
    src: mediaSrc("images", folder, file),
    width,
    height,
    alt,
  };
}

export const folders = {
  ab: "antes casa a - depois casa b",
  cd: "antes casa c - depois casa d",
  ef: "antes casa e - depois casa f",
  gh: "antes casa g - depois casa h",
  ij: "antes casa i - dapois casa j",
  kl: "antes casa k - depois casa l",
} as const;
