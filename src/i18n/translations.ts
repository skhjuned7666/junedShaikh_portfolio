import type { Locale, Translations } from "./types";

export const locales: { code: Locale; label: string; nativeLabel: string }[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
  { code: "ur", label: "Urdu", nativeLabel: "اردو" },
];

export const translations: Record<Locale, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      greeting: "Hello, I'm",
      name: "[Your Name]",
      role: "[Your Role / Title]",
      tagline:
        "Crafting digital experiences with precision, creativity, and a forward-thinking approach.",
      cta: "View My Work",
      ctaSecondary: "Get In Touch",
    },
    about: {
      title: "About Me",
      subtitle: "Who I am",
      description:
        "[Your Name] is a passionate professional based in [Your City]. With expertise in [Your Field], I specialize in building elegant, high-performance solutions that bridge design and technology. I believe in clean code, thoughtful UX, and pushing boundaries.",
      stat1Label: "Years Experience",
      stat1Value: "[X]+",
      stat2Label: "Projects Completed",
      stat2Value: "[X]+",
      stat3Label: "Happy Clients",
      stat3Value: "[X]+",
    },
    skills: {
      title: "Skills & Expertise",
      subtitle: "Technologies I work with",
    },
    projects: {
      title: "Featured Projects",
      subtitle: "Selected work and case studies",
      viewProject: "View Project",
      viewCode: "View Code",
    },
    contact: {
      title: "Get In Touch",
      subtitle: "Let's build something amazing together",
      namePlaceholder: "Your Name",
      emailPlaceholder: "your.email@example.com",
      messagePlaceholder: "Tell me about your project...",
      send: "Send Message",
      email: "[your.email@example.com]",
      phone: "[+1 (000) 000-0000]",
      location: "[Your City, Country]",
    },
    footer: {
      rights: "© 2026 [Your Brand Name]. All rights reserved.",
      builtWith: "Built with Next.js & TypeScript",
    },
  },
  hi: {
    nav: {
      home: "होम",
      about: "परिचय",
      skills: "कौशल",
      projects: "प्रोजेक्ट",
      contact: "संपर्क",
    },
    hero: {
      greeting: "नमस्ते, मैं हूँ",
      name: "[आपका नाम]",
      role: "[आपकी भूमिका / पद]",
      tagline:
        "सटीकता, रचनात्मकता और आगे की सोच के साथ डिजिटल अनुभव बनाना।",
      cta: "मेरा काम देखें",
      ctaSecondary: "संपर्क करें",
    },
    about: {
      title: "मेरे बारे में",
      subtitle: "मैं कौन हूँ",
      description:
        "[आपका नाम] [आपका शहर] में स्थित एक उत्साही पेशेवर हैं। [आपका क्षेत्र] में विशेषज्ञता के साथ, मैं डिज़ाइन और तकनीक को जोड़ने वाले elegant, high-performance समाधान बनाने में माहिर हूँ।",
      stat1Label: "वर्षों का अनुभव",
      stat1Value: "[X]+",
      stat2Label: "पूर्ण प्रोजेक्ट",
      stat2Value: "[X]+",
      stat3Label: "खुश ग्राहक",
      stat3Value: "[X]+",
    },
    skills: {
      title: "कौशल और विशेषज्ञता",
      subtitle: "जिन तकनीकों के साथ मैं काम करता/करती हूँ",
    },
    projects: {
      title: "प्रमुख प्रोजेक्ट",
      subtitle: "चयनित कार्य और केस स्टडी",
      viewProject: "प्रोजेक्ट देखें",
      viewCode: "कोड देखें",
    },
    contact: {
      title: "संपर्क करें",
      subtitle: "आइए मिलकर कुछ अद्भुत बनाएं",
      namePlaceholder: "आपका नाम",
      emailPlaceholder: "aap.email@example.com",
      messagePlaceholder: "अपने प्रोजेक्ट के बारे में बताएं...",
      send: "संदेश भेजें",
      email: "[aap.email@example.com]",
      phone: "[+91 (000) 000-0000]",
      location: "[आपका शहर, देश]",
    },
    footer: {
      rights: "© 2026 [आपका ब्रांड नाम]। सर्वाधिकार सुरक्षित।",
      builtWith: "Next.js और TypeScript से निर्मित",
    },
  },
  ur: {
    nav: {
      home: "ہوم",
      about: "تعارف",
      skills: "مہارتیں",
      projects: "منصوبے",
      contact: "رابطہ",
    },
    hero: {
      greeting: "السلام علیکم، میں ہوں",
      name: "[آپ کا نام]",
      role: "[آپ کا کردار / عہدہ]",
      tagline:
        "درستگی، تخلیقی صلاحیت اور آگے کی سوچ کے ساتھ ڈیجیٹل تجربات تخلیق کرنا۔",
      cta: "میرا کام دیکھیں",
      ctaSecondary: "رابطہ کریں",
    },
    about: {
      title: "میرے بارے میں",
      subtitle: "میں کون ہوں",
      description:
        "[آپ کا نام] [آپ کا شہر] میں مقیم ایک پرجوش پیشہ ور ہیں۔ [آپ کا شعبہ] میں مہارت کے ساتھ، میں ڈیزائن اور ٹیکنالوجی کو جوڑنے والے elegant، high-performance حل بنانے میں ماہر ہوں۔",
      stat1Label: "سالوں کا تجربہ",
      stat1Value: "[X]+",
      stat2Label: "مکمل منصوبے",
      stat2Value: "[X]+",
      stat3Label: "خوش گاہک",
      stat3Value: "[X]+",
    },
    skills: {
      title: "مہارتیں اور تخصص",
      subtitle: "جن ٹیکنالوجیز کے ساتھ میں کام کرتا/کرتی ہوں",
    },
    projects: {
      title: "نمایاں منصوبے",
      subtitle: "منتخب کام اور کیس اسٹڈیز",
      viewProject: "منصوبہ دیکھیں",
      viewCode: "کوڈ دیکھیں",
    },
    contact: {
      title: "رابطہ کریں",
      subtitle: "آئیں مل کر کچھ شاندار بنائیں",
      namePlaceholder: "آپ کا نام",
      emailPlaceholder: "aap.email@example.com",
      messagePlaceholder: "اپنے منصوبے کے بارے میں بتائیں...",
      send: "پیغام بھیجیں",
      email: "[aap.email@example.com]",
      phone: "[+92 (000) 000-0000]",
      location: "[آپ کا شہر، ملک]",
    },
    footer: {
      rights: "© 2026 [آپ کا برانڈ نام]۔ تمام حقوق محفوظ ہیں۔",
      builtWith: "Next.js اور TypeScript سے تیار",
    },
  },
};

export const skillLabels: Record<Locale, string[]> = {
  en: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Tailwind CSS",
    "Framer Motion",
    "PostgreSQL",
    "Git",
  ],
  hi: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Tailwind CSS",
    "Framer Motion",
    "PostgreSQL",
    "Git",
  ],
  ur: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Tailwind CSS",
    "Framer Motion",
    "PostgreSQL",
    "Git",
  ],
};

export const projectData: Record<
  Locale,
  { title: string; description: string; tags: string[] }[]
> = {
  en: [
    {
      title: "[Project Alpha]",
      description:
        "A modern web application showcasing responsive design and seamless user interactions.",
      tags: ["Next.js", "TypeScript", "Tailwind"],
    },
    {
      title: "[Project Beta]",
      description:
        "Full-stack platform with real-time features and optimized performance.",
      tags: ["React", "Node.js", "PostgreSQL"],
    },
    {
      title: "[Project Gamma]",
      description:
        "Creative portfolio and brand experience with motion-driven storytelling.",
      tags: ["Framer Motion", "CSS", "Design"],
    },
  ],
  hi: [
    {
      title: "[प्रोजेक्ट अल्फा]",
      description:
        "responsive डिज़ाइन और seamless उपयोगकर्ता इंटरैक्शन दिखाने वाला एक आधुनिक वेब एप्लिकेशन।",
      tags: ["Next.js", "TypeScript", "Tailwind"],
    },
    {
      title: "[प्रोजेक्ट बीटा]",
      description:
        "real-time सुविधाओं और optimized प्रदर्शन के साथ full-stack प्लेटफ़ॉर्म।",
      tags: ["React", "Node.js", "PostgreSQL"],
    },
    {
      title: "[प्रोजेक्ट गामा]",
      description:
        "motion-driven storytelling के साथ रचनात्मक portfolio और brand अनुभव।",
      tags: ["Framer Motion", "CSS", "Design"],
    },
  ],
  ur: [
    {
      title: "[پروجیکٹ الفا]",
      description:
        "responsive ڈیزائن اور seamless صارف تعاملات دکھانے والی ایک جدید ویب ایپلیکیشن۔",
      tags: ["Next.js", "TypeScript", "Tailwind"],
    },
    {
      title: "[پروجیکٹ بیٹا]",
      description:
        "real-time خصوصیات اور optimized کارکردگی کے ساتھ full-stack پلیٹ فارم۔",
      tags: ["React", "Node.js", "PostgreSQL"],
    },
    {
      title: "[پروجیکٹ گاما]",
      description:
        "motion-driven storytelling کے ساتھ تخلیقی portfolio اور brand تجربہ۔",
      tags: ["Framer Motion", "CSS", "Design"],
    },
  ],
};
