import type { LucideIcon } from "lucide-react";

export function IconBox({
  icon: Icon,
  className = "",
  size = 18,
}: {
  icon: LucideIcon;
  className?: string;
  size?: number;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-ink bg-cream ${className}`}
    >
      <Icon size={size} strokeWidth={2.25} aria-hidden />
    </span>
  );
}
