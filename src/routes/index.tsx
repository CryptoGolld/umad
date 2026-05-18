import { createFileRoute, Link } from "@tanstack/react-router";
import { Hero } from "@/components/hero/Hero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MemeCard } from "@/components/shared/MemeCard";
import { NeonButton } from "@/components/shared/NeonButton";
import trashImg from "@/assets/umad-market-trash.png";
import flushImg from "@/assets/umad-flush.png";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "$UMAD — UMA Market Abuse Division | Polymarket is Trash" },
      {
        name: "description",
        content:
          "U MAD, Polymarket? $UMAD is the decentralized truth-squad exposing UMA whale manipulation, insider trading, and rigged oracle resolutions.",
      },
      { property: "og:title", content: "$UMAD — UMA Market Abuse Division" },
      {
        property: "og:description",
        content: "The decentralized force against prediction-market abuse. U MAD?",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const teasers = [
  {
    to: "/about" as const,
    kicker: "01 / DOCTRINE",
    title: "What is $UMAD?",
    body: "A triple entendre, a movement, a decentralized M.A.D. The wordplay that became a war.",
    tone: "primary" as const,
  },
  {
    to: "/hall-of-shame" as const,
    kicker: "02 / EVIDENCE",
    title: "Hall of Shame",
    body: "Receipts. Names. Dates. The greatest hits of Polymarket manipulation, catalogued by the Division.",
    tone: "warning" as const,
  },
  {
    to: "/how-to-buy" as const,
    kicker: "03 / ENLIST",
    title: "How to Get $UMAD",
    body: "Wallet, SOL, pump.fun, ape. Four steps to load your war chest and join the truth-cannon.",
    tone: "accent" as const,
  },
  {
    to: "/community" as const,
    kicker: "04 / SIGNAL",
    title: "Oracle of the People",
    body: "Telegram war room. Twitter propaganda. Discord command. The Division never sleeps.",
    tone: "primary" as const,
  },
];

function Index() {
  return (
    <>
      <Hero />

      {/* Marquee strip */}
      <div className="overflow-hidden border-b border-border bg-warning/10 py-3">
        <div className="flex animate-[marquee_30s_linear_infinite] gap-12 whitespace-nowrap font-meme text-xl text-warning">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i}>
              POLYMARKET IS TRASH ★ UMA WHALES REKT ★ U MAD? ★ U GOT UMA'D ★ EXIT LIQUIDITY ★ $UMAD ★
            </span>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* Teaser grid */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading kicker="DIVISION BRIEFING" tone="primary">
          ENTER THE DIVISION
        </SectionHeading>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Four files. One mission. Pick your intel and start exposing the
          truth.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teasers.map((t) => (
            <Link key={t.to} to={t.to} className="group block">
              <MemeCard tone={t.tone} className="h-full">
                <div className="font-meme text-sm tracking-widest text-muted-foreground">
                  // {t.kicker}
                </div>
                <h3 className="mt-2 font-display text-2xl text-foreground transition group-hover:text-primary">
                  {t.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">{t.body}</p>
                <div className="mt-5 font-meme text-sm text-primary">
                  OPEN FILE →
                </div>
              </MemeCard>
            </Link>
          ))}
        </div>
      </section>

      {/* Trash banner */}
      <section className="relative overflow-hidden border-y border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading kicker="OUR VERDICT" tone="warning">
              POLYMARKET IS TRASH.
            </SectionHeading>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              UMA whale manipulation. Insider trading. Opaque oracles. Broken
              promises. Honest traders got rekt while insiders cashed out.
              We're here to make sure no one ever asks{" "}
              <span className="font-meme text-warning">"U Mad?"</span> about a
              rigged market again. Honest bets flipped on a whale's whim —
              that's getting{" "}
              <span className="font-meme text-accent">UMA'd</span>, and we're
              done watching it happen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <NeonButton to="/hall-of-shame" variant="warning">
                SEE THE RECEIPTS
              </NeonButton>
              <NeonButton to="/about" variant="outline">
                READ THE DOCTRINE
              </NeonButton>
            </div>
          </div>
          <div className="relative">
            <img
              src={trashImg}
              alt="Polymarket logos and verification badges dumped in a graffitied alley trash can"
              className="w-full border border-warning/40 shadow-glow-warning"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Flush CTA */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div className="order-2 lg:order-1">
          <img
            src={flushImg}
            alt="$UMAD mascot flushing the Polymarket logo down a toilet"
            className="w-full border border-primary/40"
            loading="lazy"
          />
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading kicker="ENLIST NOW" tone="primary">
            READY TO GET $UMAD?
          </SectionHeading>
          <p className="mt-6 text-lg text-muted-foreground">
            Turn the rage into action. Grab a wallet, load up, and swap into
            the people's oracle. The Division is hiring agents, not
            spectators.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <NeonButton to="/how-to-buy" variant="primary" size="lg">
              GET $UMAD
            </NeonButton>
            <NeonButton to="/community" variant="outline" size="lg">
              JOIN THE WAR ROOM
            </NeonButton>
          </div>
        </div>
      </section>
    </>
  );
}
