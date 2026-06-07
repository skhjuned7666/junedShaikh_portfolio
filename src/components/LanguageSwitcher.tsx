"use client";

import { useLanguage } from "@/context/LanguageContext";
import { locales } from "@/i18n/translations";
import type { Locale } from "@/i18n/types";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex border border-ink bg-cream">
      {locales.map(({ code, nativeLabel }) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code as Locale)}
          className={`border-r border-ink px-3 py-2 font-mono text-xs font-bold uppercase last:border-r-0 transition-colors ${
            locale === code
              ? "bg-rust text-cream"
              : "text-ink hover:bg-wheat"
          }`}
          aria-label={`Switch to ${nativeLabel}`}
          aria-pressed={locale === code}
        >
          {nativeLabel}
        </button>
      ))}
    </div>
  );
}

export function BrandLogo() {
  return (
    <a href="#home" className="group flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center border border-ink bg-rust font-display text-sm font-black text-cream shadow-[3px_3px_0_rgba(44,40,36,0.2)] transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[4px_4px_0_rgba(44,40,36,0.25)]">
        YB
      </span>
      <div className="hidden sm:block">
        <p className="font-display text-sm font-black uppercase leading-none tracking-tight text-ink">
          [Your Brand]
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
          Portfolio / 2026
        </p>
      </div>
    </a>
  );
}
