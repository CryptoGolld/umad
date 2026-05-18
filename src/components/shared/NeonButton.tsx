import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type Props = {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: "primary" | "warning" | "outline";
  size?: "md" | "lg";
};

export function NeonButton({ to, href, children, variant = "primary", size = "md" }: Props) {
  const base =
    "inline-flex items-center justify-center font-display tracking-widest transition select-none";
  const sizes = size === "lg" ? "px-7 py-4 text-base" : "px-5 py-3 text-sm";
  const variants =
    variant === "warning"
      ? "border border-warning bg-warning text-warning-foreground hover:bg-warning/85 shadow-glow-warning"
      : variant === "outline"
      ? "border border-primary text-primary bg-transparent hover:bg-primary/10"
      : "border border-primary bg-primary text-primary-foreground hover:bg-primary/85 shadow-glow-primary animate-neon-pulse";

  const cls = `${base} ${sizes} ${variants}`;

  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href ?? "#"} className={cls} target={href ? "_blank" : undefined} rel="noreferrer">
      {children}
    </a>
  );
}
