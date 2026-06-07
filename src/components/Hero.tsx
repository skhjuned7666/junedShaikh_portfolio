"use client";

import { PortfolioImage } from "./ui/PortfolioImage";
import {
  ArrowRight,
  Briefcase,
  Clock,
  FolderKanban,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { getSkillIcon } from "@/lib/icons";
import { aestheticImages } from "@/lib/images";
import { IconBox } from "./ui/IconBox";
import { Box } from "./ui/Box";

const techStack = ["React", "Next.js", "TypeScript"];

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="border-b-3 border-ink">
      <div className="mx-auto max-w-7xl">
        <div className="grid min-h-[calc(100vh-60px)] lg:grid-cols-12">
          <div className="flex flex-col justify-between border-b-3 border-ink p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="mb-6 inline-flex items-center gap-2 border border-ink bg-moss px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-cream">
                <Briefcase size={14} aria-hidden />
                Available for work
              </span>

              <div className="mb-6 flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-ink shadow-[3px_3px_0_rgba(44,40,36,0.2)]">
                  <PortfolioImage
                    src={aestheticImages.heroProfile}
                    alt="[Your Name] profile"
                    fallbackKey="heroProfile"
                    fill
                    className="object-cover"
                    sizes="64px"
                    priority
                  />
                </div>
                <div>
                  <p className="font-mono text-sm uppercase tracking-widest text-ink/60">
                    {t.hero.greeting}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
                    [Your Brand Name]
                  </p>
                </div>
              </div>

              <h1 className="mb-4 font-display text-5xl font-black uppercase leading-[0.9] tracking-tighter text-ink sm:text-6xl xl:text-7xl">
                {t.hero.name}
              </h1>
              <div className="my-4 inline-flex items-center gap-2 border border-ink bg-wheat px-4 py-2">
                <Sparkles size={16} className="text-rust" aria-hidden />
                <p className="font-mono text-base font-bold uppercase sm:text-lg">
                  {t.hero.role}
                </p>
              </div>
              <p className="max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">
                {t.hero.tagline}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-sm"
              >
                {t.hero.cta}
                <ArrowRight size={16} aria-hidden />
              </a>
              <a
                href="#contact"
                className="btn-secondary inline-flex items-center gap-2 px-8 py-4 text-sm"
              >
                {t.hero.ctaSecondary}
              </a>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 grid-rows-3 lg:col-span-7">
            <Box
              variant="accent"
              className="col-span-1 row-span-1 flex flex-col justify-between p-5 !rounded-none !border-0 !shadow-none border-r border-b border-ink"
            >
              <span className="flex items-center gap-2 font-mono text-xs uppercase opacity-80">
                <IconBox icon={FolderKanban} className="h-8 w-8" size={16} />
                Projects
              </span>
              <span className="font-display text-5xl font-black">[X]+</span>
            </Box>

            <div className="bento-cell relative col-span-1 row-span-2 min-h-[200px]">
              <PortfolioImage
                src={aestheticImages.heroMain}
                alt="Aesthetic abstract art"
                fallbackKey="heroMain"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>

            <Box
              variant="sage"
              className="col-span-1 row-span-1 flex flex-col justify-between p-5 !rounded-none !border-0 !shadow-none border-r border-b border-ink"
            >
              <span className="flex items-center gap-2 font-mono text-xs uppercase opacity-80">
                <IconBox icon={Clock} className="h-8 w-8 bg-cream/20" size={16} />
                Experience
              </span>
              <span className="font-display text-5xl font-black">[X]+</span>
            </Box>

            <div className="bento-cell relative col-span-1 row-span-1 min-h-[160px]">
              <PortfolioImage
                src={aestheticImages.heroAccent}
                alt="Aesthetic tech visual"
                fallbackKey="heroAccent"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>

            <Box
              variant="mustard"
              className="col-span-2 row-span-1 flex items-center justify-between gap-4 p-5 !rounded-none !border-0 !shadow-none border-t border-ink"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-widest opacity-60">
                  Brand
                </p>
                <p className="font-display text-2xl font-black uppercase">
                  [Your Brand Name]
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => {
                  const Icon = getSkillIcon(tech);
                  return (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 border border-ink bg-cream px-2.5 py-1 font-mono text-xs font-bold uppercase"
                    >
                      {Icon && <Icon size={14} aria-hidden />}
                      {tech}
                    </span>
                  );
                })}
              </div>
            </Box>
          </div>
        </div>
      </div>
    </section>
  );
}
