import type { ReactNode } from "react";

export function MemeCard({
  children,
  tone = "primary",
  className = "",
}: {
  children: ReactNode;
  tone?: "primary" | "warning" | "accent" | "neutral";
  className?: string;
}) {
  const border =
    tone === "warning"
      ? "border-warning/60 hover:shadow-glow-warning"
      : tone === "accent"
      ? "border-accent/60"
      : tone === "neutral"
      ? "border-border"
      : "border-primary/50 hover:shadow-glow-primary";
  return (
    <div
      className={`relative border ${border} bg-card/70 p-6 transition duration-200 hover:-translate-y-0.5 ${className}`}
    >
      {/* corner ticks */}
      <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-primary" />
      <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-primary" />
      <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-primary" />
      <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-primary" />
      {children}
    </div>
  );
}
