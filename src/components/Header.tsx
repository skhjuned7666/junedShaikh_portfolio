"use client";

import {
  FolderOpen,
  Home,
  Layers,
  Mail,
  User,
  Wrench,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { BrandLogo, LanguageSwitcher } from "./LanguageSwitcher";

const navIds = ["home", "about", "skills", "projects", "contact"] as const;

const navIcons = {
  home: Home,
  about: User,
  skills: Wrench,
  projects: FolderOpen,
  contact: Mail,
} as const;

export function Header() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: navIds[0], label: t.nav.home },
    { id: navIds[1], label: t.nav.about },
    { id: navIds[2], label: t.nav.skills },
    { id: navIds[3], label: t.nav.projects },
    { id: navIds[4], label: t.nav.contact },
  ];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b-3 border-ink bg-sand">
        <div className="mx-auto flex max-w-7xl items-stretch">
          <div className="flex flex-1 items-center border-r-3 border-ink px-4 py-3 sm:px-6">
            <BrandLogo />
          </div>

          <nav className="hidden items-stretch lg:flex">
            {navItems.map((item, i) => {
              const Icon = navIcons[item.id];
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex items-center gap-2 border-r-3 border-ink px-5 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:bg-wheat"
                >
                  <Icon size={14} strokeWidth={2.5} aria-hidden />
                  {String(i + 1).padStart(2, "0")}. {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-stretch lg:flex">
            <div className="flex items-center border-r-3 border-ink px-4">
              <LanguageSwitcher />
            </div>
            <a
              href="#contact"
              className="flex items-center gap-2 bg-rust px-6 font-mono text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:bg-clay"
            >
              {t.hero.ctaSecondary}
              <Mail size={14} aria-hidden />
            </a>
          </div>

          <button
            type="button"
            className="flex w-14 flex-col items-center justify-center gap-1.5 border-l-3 border-ink bg-wheat lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <Layers
              size={20}
              className={`transition-transform ${menuOpen ? "rotate-90" : ""}`}
            />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col bg-sand pt-[60px] lg:hidden">
          <nav className="flex flex-col border-b-3 border-ink">
            {navItems.map((item, i) => {
              const Icon = navIcons[item.id];
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 border-b-2 border-ink px-6 py-4 font-mono text-sm font-bold uppercase tracking-wider hover:bg-wheat"
                >
                  <Icon size={16} aria-hidden />
                  {String(i + 1).padStart(2, "0")} — {item.label}
                </a>
              );
            })}
          </nav>
          <div className="flex flex-col gap-4 p-6">
            <LanguageSwitcher />
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-4 text-sm"
            >
              <Mail size={16} aria-hidden />
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
