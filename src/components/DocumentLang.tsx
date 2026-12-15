"use client";

import { useEffect } from "react";
import type { Locale } from "@/content/site";

export function DocumentLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale === "es" ? "es" : "en-US";
  }, [locale]);

  return null;
}
