import en, { type Dictionary } from "@/dictionaries/en";
import fr from "@/dictionaries/fr";
import ar from "@/dictionaries/ar";

export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = { en, fr, ar };

export const localeNames: Record<Locale, string> = { en: "EN", fr: "FR", ar: "عربي" };
export const ogLocales: Record<Locale, string> = { en: "en_GB", fr: "fr_FR", ar: "ar_MA" };

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function isRtl(locale: Locale): boolean {
  return locale === "ar";
}

export type { Dictionary };
