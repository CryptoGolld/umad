import type { ReactNode } from "react";

export function StepCard({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="relative border border-border bg-card/60 p-6">
      <div className="absolute -top-4 left-6 border border-primary bg-background px-3 py-1 font-meme text-lg text-primary text-glow-primary">
        STEP {String(step).padStart(2, "0")}
      </div>
      <h3 className="mt-2 font-display text-2xl text-foreground">{title}</h3>
      <div className="mt-3 text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
}
