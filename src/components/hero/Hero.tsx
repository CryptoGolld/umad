import { NeonButton } from "@/components/shared/NeonButton";
import { GlitchText } from "@/components/shared/GlitchText";
import heroImg from "@/assets/umad-umad-mad.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="scanlines pointer-events-none absolute inset-0" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12 lg:py-28">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 border border-warning/60 bg-warning/10 px-3 py-1 font-meme text-sm tracking-widest text-warning">
            <span className="h-2 w-2 animate-pulse bg-warning" />
            UMA MARKET ABUSE DIVISION — ACTIVE
          </div>
          <h1 className="mt-6 font-display text-5xl leading-[0.9] sm:text-6xl md:text-7xl lg:text-8xl">
            <GlitchText className="block text-foreground">U MAD,</GlitchText>
            <span className="block text-warning text-glow-warning">POLYMARKET?</span>
            <span className="mt-2 block text-primary text-glow-primary">
              WE ARE. <span className="font-meme align-middle text-3xl sm:text-4xl">($UMAD)</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            The UMA Market Abuse Division is here to expose the truth, one
            manipulated market at a time.{" "}
            <span className="text-foreground">
              Your bets, your future, our fight.
            </span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <NeonButton to="/community" variant="primary" size="lg">
              JOIN THE DIVISION
            </NeonButton>
            <NeonButton to="/how-to-buy" variant="warning" size="lg">
              GET $UMAD
            </NeonButton>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
            {[
              { k: "AGENTS", v: "∞" },
              { k: "TARGET", v: "POLYMARKET" },
              { k: "STATUS", v: "MAD" },
            ].map((s) => (
              <div key={s.k}>
                <dt className="font-meme text-xs tracking-widest text-muted-foreground">
                  {s.k}
                </dt>
                <dd className="mt-1 font-display text-2xl text-primary">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-chaos opacity-20 blur-3xl" />
          <img
            src={heroImg}
            alt="$UMAD agent of the M.A.D. division exposing Polymarket manipulation with a neon-green magnifier"
            className="relative w-full border border-primary/40 shadow-glow-primary"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
