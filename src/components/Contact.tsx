"use client";

import { PortfolioImage } from "./ui/PortfolioImage";
import { AtSign, Mail, MapPin, MessageSquare, Phone, Send, User } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { aestheticImages } from "@/lib/images";
import { SectionLabel, SectionTitle } from "./ui/Box";

const contactIcons = {
  Email: Mail,
  Phone: Phone,
  Location: MapPin,
};

const socialLinks = [
  { label: "GitHub", href: "#", icon: FaGithub, bg: "bg-cream" },
  { label: "LinkedIn", href: "#", icon: FaLinkedin, bg: "bg-blush" },
  { label: "Twitter", href: "#", icon: FaXTwitter, bg: "bg-celadon text-cream" },
];

export function Contact() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    { label: "Email", value: t.contact.email, color: "bg-wheat" },
    { label: "Phone", value: t.contact.phone, color: "bg-blush" },
    { label: "Location", value: t.contact.location, color: "bg-moss text-cream" },
  ];

  return (
    <section id="contact" className="border-b-3 border-ink">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 border-b-3 border-ink bg-rust p-6 text-cream sm:flex-row sm:items-end sm:justify-between sm:p-10">
          <div>
            <SectionLabel>{t.contact.subtitle}</SectionLabel>
            <div className="mt-4">
              <SectionTitle>{t.contact.title}</SectionTitle>
            </div>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest opacity-70">
            05 / Contact
          </p>
        </div>

        <div className="grid lg:grid-cols-2">
          <div className="border-b-3 border-ink lg:border-b-0 lg:border-r-3">
            <div className="relative h-48 border-b-3 border-ink sm:h-56">
              <PortfolioImage
                src={aestheticImages.contactBg}
                alt="Aesthetic contact background"
                fallbackKey="contactBg"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-ink/20">
                <span className="flex h-16 w-16 items-center justify-center border border-cream bg-rust/90 text-cream">
                  <Mail size={28} aria-hidden />
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {contactInfo.map((item) => {
                const Icon = contactIcons[item.label as keyof typeof contactIcons];
                return (
                  <div
                    key={item.label}
                    className={`${item.color} border-b-3 border-ink p-5 sm:border-b-0 sm:border-r-3 last:border-r-0 lg:border-b-3 lg:border-r-0 xl:border-b-0 xl:border-r-3 xl:last:border-r-0`}
                  >
                    <span className="mb-3 flex h-9 w-9 items-center justify-center border border-ink bg-cream/50">
                      <Icon size={16} aria-hidden />
                    </span>
                    <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-widest opacity-60">
                      {item.label}
                    </p>
                    <p className="font-display text-sm font-black uppercase leading-snug">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-0 border-t-3 border-ink">
              {socialLinks.map(({ label, href, icon: Icon, bg }) => (
                <a
                  key={label}
                  href={href}
                  className={`${bg} flex flex-1 flex-col items-center justify-center gap-1.5 border-r border-ink py-4 transition-colors last:border-r-0 hover:bg-ink hover:text-cream`}
                  aria-label={label}
                >
                  <Icon size={20} aria-hidden />
                  <span className="font-mono text-[10px] font-bold uppercase">{label}</span>
                </a>
              ))}
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-0 bg-cream"
          >
            <div className="border-b-3 border-ink p-6 sm:p-8">
              <label className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest">
                <User size={14} aria-hidden />
                Name
              </label>
              <input
                type="text"
                required
                placeholder={t.contact.namePlaceholder}
                className="input-box w-full px-4 py-3 font-mono text-sm"
              />
            </div>
            <div className="border-b-3 border-ink p-6 sm:p-8">
              <label className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest">
                <AtSign size={14} aria-hidden />
                Email
              </label>
              <input
                type="email"
                required
                placeholder={t.contact.emailPlaceholder}
                className="input-box w-full px-4 py-3 font-mono text-sm"
              />
            </div>
            <div className="flex flex-1 flex-col border-b-3 border-ink p-6 sm:p-8">
              <label className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest">
                <MessageSquare size={14} aria-hidden />
                Message
              </label>
              <textarea
                required
                rows={6}
                placeholder={t.contact.messagePlaceholder}
                className="input-box w-full flex-1 resize-none px-4 py-3 font-mono text-sm"
              />
            </div>
            <button
              type="submit"
              className="btn-primary inline-flex w-full items-center justify-center gap-2 py-5 text-sm sm:text-base"
            >
              {submitted ? (
                "✓ Sent!"
              ) : (
                <>
                  <Send size={16} aria-hidden />
                  {t.contact.send}
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
