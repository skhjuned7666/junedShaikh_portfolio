"use client";

import { PortfolioImage } from "./ui/PortfolioImage";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { getSkillIcon } from "@/lib/icons";
import { aestheticImages } from "@/lib/images";
import { SectionLabel, SectionTitle } from "./ui/Box";

const skillColors = [
  "bg-cream",
  "bg-wheat",
  "bg-blush",
  "bg-moss text-cream",
  "bg-ochre text-cream",
  "bg-celadon text-cream",
  "bg-dusty-mauve text-cream",
  "bg-clay text-cream",
];

export function Skills() {
  const { t, skills } = useLanguage();

  return (
    <section id="skills" className="border-b-3 border-ink">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 border-b-3 border-ink bg-dusty-mauve p-6 text-cream sm:flex-row sm:items-end sm:justify-between sm:p-10">
          <div>
            <SectionLabel>{t.skills.subtitle}</SectionLabel>
            <div className="mt-4">
              <SectionTitle>{t.skills.title}</SectionTitle>
            </div>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest opacity-70">
            03 / Skills Grid
          </p>
        </div>

        <div className="relative h-36 border-b-3 border-ink sm:h-44">
          <PortfolioImage
            src={aestheticImages.skillsBanner}
            alt="Code and design workspace"
            fallbackKey="skillsBanner"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-ink/30" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4">
          {skills.map((skill, i) => {
            const Icon = getSkillIcon(skill);
            return (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className={`${skillColors[i % skillColors.length]} group flex aspect-square flex-col justify-between border border-ink p-4 sm:p-6`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {Icon && (
                    <span className="flex h-9 w-9 items-center justify-center border border-ink bg-cream/40">
                      <Icon size={20} aria-hidden />
                    </span>
                  )}
                </div>
                <span className="font-display text-base font-black uppercase leading-tight sm:text-lg">
                  {skill}
                </span>
                <span className="h-1 w-full origin-left scale-x-0 bg-ink transition-transform group-hover:scale-x-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
