import type { ReactNode } from "react";

export function SectionHeading({
  kicker,
  children,
  tone = "primary",
  align = "left",
}: {
  kicker?: string;
  children: ReactNode;
  tone?: "primary" | "warning" | "accent";
  align?: "left" | "center";
}) {
  const glow =
    tone === "warning"
      ? "text-warning text-glow-warning"
      : tone === "accent"
      ? "text-accent text-glow-accent"
      : "text-primary text-glow-primary";
  return (
    <div className={align === "center" ? "text-center" : ""}>
      {kicker && (
        <div className="font-meme text-base tracking-widest text-muted-foreground">
          // {kicker}
        </div>
      )}
      <h2 className={`mt-2 font-display text-4xl leading-[0.95] sm:text-5xl md:text-6xl ${glow}`}>
        {children}
      </h2>
    </div>
  );
}
