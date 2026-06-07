"use client";

import { PortfolioImage } from "./ui/PortfolioImage";
import { Calendar, FolderCheck, User, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { aestheticImages } from "@/lib/images";
import { Box } from "./ui/Box";
import { SectionLabel, SectionTitle } from "./ui/Box";

const statIcons = [Calendar, FolderCheck, Users];

export function About() {
  const { t } = useLanguage();

  const statItems = [
    { label: t.about.stat1Label, value: t.about.stat1Value, color: "bg-rust" },
    { label: t.about.stat2Label, value: t.about.stat2Value, color: "bg-celadon" },
    { label: t.about.stat3Label, value: t.about.stat3Value, color: "bg-clay" },
  ];

  return (
    <section id="about" className="border-b-3 border-ink">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 border-b-3 border-ink bg-cream p-6 sm:flex-row sm:items-end sm:justify-between sm:p-10">
          <div>
            <SectionLabel>{t.about.subtitle}</SectionLabel>
            <div className="mt-4">
              <SectionTitle>{t.about.title}</SectionTitle>
            </div>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest text-ink/50">
            02 / About Section
          </p>
        </div>

        {/* Image gallery strip */}
        <div className="grid grid-cols-2 border-b-3 border-ink sm:grid-cols-4">
          {aestheticImages.gallery.map((src, i) => (
            <div
              key={`gallery-${i}`}
              className="relative aspect-[4/3] border-r border-b border-ink sm:border-b-0 last:border-r-0 sm:[&:nth-child(2)]:border-r"
            >
              <PortfolioImage
                src={src}
                alt={`Gallery image ${i + 1}`}
                fallbackKey="gallery"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative min-h-[360px] border-b-3 border-ink lg:col-span-5 lg:min-h-[480px] lg:border-b-0 lg:border-r-3"
          >
            <PortfolioImage
              src={aestheticImages.aboutPortrait}
              alt="[Your Name] portrait placeholder"
              fallbackKey="aboutPortrait"
              fill
              className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute bottom-0 left-0 flex items-center gap-3 border-t-3 border-r-3 border-ink bg-wheat px-5 py-3">
              <span className="flex h-10 w-10 items-center justify-center border border-ink bg-cream">
                <User size={18} aria-hidden />
              </span>
              <div>
                <p className="font-display text-lg font-black uppercase">[Your Name]</p>
                <p className="font-mono text-xs uppercase">{t.hero.role}</p>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col lg:col-span-7">
            <div className="relative h-40 border-b-3 border-ink sm:h-48">
              <PortfolioImage
                src={aestheticImages.aboutWorkspace}
                alt="Workspace aesthetic"
                fallbackKey="aboutWorkspace"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>

            <Box className="flex-1 !rounded-none !border-0 !shadow-none border-b-3 border-ink p-8 sm:p-10">
              <p className="text-lg leading-relaxed text-ink/80">{t.about.description}</p>
            </Box>

            <div className="grid grid-cols-1 sm:grid-cols-3">
              {statItems.map((stat, i) => {
                const Icon = statIcons[i];
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`${stat.color} flex flex-col justify-between gap-4 border-b-3 border-ink p-6 text-cream sm:border-b-0 sm:border-r-3 last:border-r-0`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center border border-cream/30 bg-cream/10">
                      <Icon size={18} aria-hidden />
                    </span>
                    <div>
                      <span className="block font-display text-4xl font-black sm:text-5xl">
                        {stat.value}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider opacity-90">
                        {stat.label}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
