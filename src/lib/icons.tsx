import {
  SiFramer,
  SiGit,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";

export const skillIconMap: Record<string, IconType> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  "Node.js": SiNodedotjs,
  "Tailwind CSS": SiTailwindcss,
  "Framer Motion": SiFramer,
  PostgreSQL: SiPostgresql,
  Git: SiGit,
};

export function getSkillIcon(skill: string): IconType | null {
  return skillIconMap[skill] ?? null;
}
