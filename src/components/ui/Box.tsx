import { motion, type HTMLMotionProps } from "framer-motion";

type BoxProps = HTMLMotionProps<"div"> & {
  variant?: "default" | "filled" | "accent" | "mustard" | "sage" | "terracotta";
  hover?: boolean;
};

const variants = {
  default: "bg-cream",
  filled: "bg-ink text-cream",
  accent: "bg-rust text-cream",
  mustard: "bg-marigold text-ink",
  sage: "bg-celadon text-cream",
  terracotta: "bg-dusty-mauve text-cream",
};

export function Box({
  variant = "default",
  hover = false,
  className = "",
  children,
  ...props
}: BoxProps) {
  return (
    <motion.div
      className={`box ${variants[variant]} ${hover ? "box-hover cursor-pointer" : ""} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block border border-ink bg-wheat px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-ink">
      {children}
    </span>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-4xl font-black uppercase leading-none tracking-tighter text-ink sm:text-5xl lg:text-6xl">
      {children}
    </h2>
  );
}
