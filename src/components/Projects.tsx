"use client";

import { PortfolioImage } from "./ui/PortfolioImage";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { aestheticImages } from "@/lib/images";
import { SectionLabel, SectionTitle } from "./ui/Box";

export function Projects() {
  const { t, projects } = useLanguage();

  return (
    <section id="projects" className="border-b-3 border-ink">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 border-b-3 border-ink bg-celadon p-6 text-cream sm:flex-row sm:items-end sm:justify-between sm:p-10">
          <div>
            <SectionLabel>{t.projects.subtitle}</SectionLabel>
            <div className="mt-4">
              <SectionTitle>{t.projects.title}</SectionTitle>
            </div>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest opacity-70">
            04 / Work Showcase
          </p>
        </div>

        <div className="grid lg:grid-cols-12">
          <motion.article
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="group relative border-b-3 border-ink lg:col-span-7 lg:border-b-0 lg:border-r-3"
          >
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[480px]">
              <PortfolioImage
                src={aestheticImages.projects[0]}
                alt={projects[0].title}
                fallbackKey="project"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-ink/20 transition-opacity group-hover:bg-ink/10" />
              <span className="absolute left-4 top-4 flex items-center gap-2 border border-ink bg-cream/90 px-3 py-1.5 font-mono text-xs font-bold uppercase">
                <ExternalLink size={14} aria-hidden />
                Featured
              </span>
            </div>
            <div className="border-t-3 border-ink bg-cream p-6 sm:p-8">
              <div className="mb-3 flex items-start justify-between gap-4">
                <span className="border border-ink bg-rust px-3 py-1 font-mono text-xs font-bold text-cream">
                  01 — Featured
                </span>
                <span className="font-display text-4xl font-black text-ink/10">01</span>
              </div>
              <h3 className="mb-2 font-display text-2xl font-black uppercase">
                {projects[0].title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-ink/70">
                {projects[0].description}
              </p>
              <div className="mb-6 flex flex-wrap gap-2">
                {projects[0].tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-ink bg-wheat px-2 py-0.5 font-mono text-xs font-bold uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="btn-primary inline-flex flex-1 items-center justify-center gap-2 py-3 text-xs"
                >
                  <ExternalLink size={14} aria-hidden />
                  {t.projects.viewProject}
                </a>
                <a
                  href="#"
                  className="btn-secondary inline-flex flex-1 items-center justify-center gap-2 py-3 text-xs"
                >
                  <FaGithub size={14} aria-hidden />
                  {t.projects.viewCode}
                </a>
              </div>
            </div>
          </motion.article>

          <div className="flex flex-col lg:col-span-5">
            {projects.slice(1).map((project, idx) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="group flex flex-1 flex-col border-b-3 border-ink last:border-b-0"
              >
                <div className="relative h-44 sm:h-48">
                  <PortfolioImage
                    src={aestheticImages.projects[idx + 1]}
                    alt={project.title}
                    fallbackKey="project"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center border border-ink bg-cream/90 opacity-0 transition-opacity group-hover:opacity-100">
                    <ExternalLink size={14} aria-hidden />
                  </span>
                </div>
                <div className="flex flex-1 flex-col bg-cream p-5 sm:p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-xs font-bold uppercase text-ink/50">
                      {String(idx + 2).padStart(2, "0")}
                    </span>
                    <div className="flex gap-2">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="border border-ink px-2 py-0.5 font-mono text-[10px] uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="mb-1 font-display text-lg font-black uppercase">
                    {project.title}
                  </h3>
                  <p className="mb-4 flex-1 text-xs leading-relaxed text-ink/60">
                    {project.description}
                  </p>
                  <div className="flex gap-2">
                    <a
                      href="#"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 border border-ink bg-ink py-2 font-mono text-[10px] font-bold uppercase text-cream hover:bg-rust"
                    >
                      <ExternalLink size={12} aria-hidden />
                      {t.projects.viewProject}
                    </a>
                    <a
                      href="#"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 border border-ink py-2 font-mono text-[10px] font-bold uppercase hover:bg-wheat"
                    >
                      <FaGithub size={12} aria-hidden />
                      {t.projects.viewCode}
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
