"use client";

import { useTranslation } from "@/hooks/use-translation";
import { locales, localeLabels, Locale } from "@/i18n";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation();

  return (
    <div className="flex items-center gap-2">
      {locales.map((l) => (
        <button
          key={l}
          onClick={() => setLocale(l)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            locale === l
              ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
              : "bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-white"
          }`}
        >
          {localeLabels[l]}
        </button>
      ))}
    </div>
  );
}