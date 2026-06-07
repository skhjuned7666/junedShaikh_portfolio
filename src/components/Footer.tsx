"use client";

import { Code2, Heart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-3">
        <div className="border-b-2 border-cream/20 p-6 sm:border-b-0 sm:border-r-2">
          <p className="flex items-center gap-2 font-display text-lg font-black uppercase">
            [Your Brand]
          </p>
          <p className="mt-1 flex items-center gap-1.5 font-mono text-xs opacity-50">
            <Code2 size={12} aria-hidden />
            {t.footer.builtWith}
          </p>
        </div>
        <div className="flex items-center border-b-2 border-cream/20 p-6 sm:border-b-0 sm:border-r-2">
          <p className="font-mono text-xs uppercase tracking-wider opacity-70">
            {t.footer.rights}
          </p>
        </div>
        <div className="flex items-center justify-start gap-0 p-0 sm:justify-end">
          {["Home", "Work", "Contact"].map((link, i) => (
            <a
              key={link}
              href={`#${link === "Home" ? "home" : link === "Work" ? "projects" : "contact"}`}
              className={`flex-1 border-r border-cream/20 px-4 py-6 text-center font-mono text-xs font-bold uppercase transition-colors hover:bg-rust sm:flex-none sm:px-6 ${
                i === 2 ? "border-r-0" : ""
              }`}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-cream/10 py-3 text-center">
        <p className="flex items-center justify-center gap-1 font-mono text-[10px] uppercase tracking-widest opacity-40">
          Made with <Heart size={10} className="text-rust" aria-hidden /> — [Your Brand Name]
        </p>
      </div>
    </footer>
  );
}
