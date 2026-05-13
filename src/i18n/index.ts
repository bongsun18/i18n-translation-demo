import ko from "./locales/ko/translation.json";
import en from "./locales/en/translation.json";

export type Locale = "ko" | "en";

export const locales: Locale[] = ["ko", "en"];
export const defaultLocale: Locale = "ko";

export const translations: Record<Locale, typeof ko> = { ko, en };

export type TranslationKey = NestedKeys<typeof ko>;

// --- Type-level nested key extraction ---
type NestedKeys<T> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends object
        ? `${K}` | `${K}.${NestedKeys<T[K]>}`
        : `${K}`;
    }[keyof T & string]
  : never;

/** Supported locale labels for UI */
export const localeLabels: Record<Locale, string> = {
  ko: "한국어",
  en: "English",
};