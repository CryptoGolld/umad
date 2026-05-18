import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MemeCard } from "@/components/shared/MemeCard";
import { ManipulationTable } from "@/components/hall/ManipulationTable";
import { NeonButton } from "@/components/shared/NeonButton";
import trashImg from "@/assets/umad-market-trash.png";

export const Route = createFileRoute("/hall-of-shame")({
  component: HallOfShamePage,
  head: () => ({
    meta: [
      { title: "Hall of Shame — Why Polymarket is TRASH | $UMAD" },
      {
        name: "description",
        content:
          "The receipts: Ukraine minerals, Zelenskyy suit, UFO files, Clavicular — four documented UMA whale attacks on Polymarket resolutions, plus the WSJ data on dispute capture.",
      },
      { property: "og:title", content: "Hall of Shame — The Receipts" },
      {
        property: "og:description",
        content:
          "Polymarket's catalogue of manipulation, documented by the UMA Market Abuse Division.",
      },
      { property: "og:url", content: "/hall-of-shame" },
    ],
    links: [{ rel: "canonical", href: "/hall-of-shame" }],
  }),
});

const receipts = [
  {
    title: "Ukraine–Trump Critical Minerals Deal",
    meta: "March 24–25, 2025 · UMA Whale Governance Attack",
    body: "Market: \"Will Ukraine agree to Trump's mineral deal before April?\" Odds skyrocketed from 9% to 100% — despite no binding agreement ever being signed. On-chain data revealed a single whale spread 5M UMA across three wallets (~25% of active voting power) to force 'Yes' and protect heavy directional bets. Polymarket itself called it an 'unprecedented governance attack.' Refunds? Denied.",
  },
  {
    title: "Zelenskyy Suit Market",
    meta: "June 2025 · Conflict-of-Interest Vote",
    body: "Market: \"Will Zelenskyy wear a suit before July?\" A massive late surge of 'No' votes overrode photographic and video reality. Large UMA holders with opposing financial positions inside the same market used concentrated voting weight to resolve it in favor of their own book.",
  },
  {
    title: "Trump Declassifies UFO Files",
    meta: "Late 2025 · Last-Minute Oracle Override",
    body: "Market: \"Trump declassifies UFO files in 2025?\" The market was objectively tracking toward 'No' — no public declassification ever happened. A last-minute concentrated bloc of UMA tokens overrode the outcome, resolving 'Yes' and pocketing the payout while organic 'No' bettors got wiped.",
  },
  {
    title: "Clavicular Pregnancy Market",
    meta: "April 30, 2026 · $16M Whale Dispute Capture",
    body: "Market: \"Clavicular pregnancy in 2026?\" Streamer Braden Eric Peters ('Clavicular') made an unverified, widely-debunked claim that his girlfriend was pregnant 10 days into the relationship. Despite contract rules excluding non-credible announcements, a single address staking 1.3M UMA forced 'Yes' to protect ~$16M in pool volume — triggering massive outcry against the UMA network.",
  },
];

function HallOfShamePage() {
  return (
    <article>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <img
            src={trashImg}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
          <div className="inline-flex items-center gap-2 border border-warning/60 bg-warning/10 px-3 py-1 font-meme text-sm tracking-widest text-warning">
            <span className="h-2 w-2 animate-pulse bg-warning" />
            EVIDENCE LOCKER — OPEN
          </div>
          <h1 className="mt-6 font-display text-5xl leading-[0.9] sm:text-6xl md:text-7xl">
            <span className="block text-foreground">WHY POLYMARKET</span>
            <span className="block text-warning text-glow-warning">IS TRASH.</span>
            <span className="mt-2 block font-meme text-2xl text-primary text-glow-primary">
              // WE GOT THE RECEIPTS.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Let's not mince words. Polymarket, you had one job: fair prediction
            markets. And you fumbled it. Hard. Here's why we're calling you
            out:
          </p>
        </div>
      </section>

      {/* Receipts */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          {receipts.map((r, i) => (
            <MemeCard key={r.title} tone={i % 2 === 0 ? "warning" : "primary"}>
              <div className="font-meme text-sm tracking-widest text-muted-foreground">
                // EXHIBIT {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-2 font-display text-2xl text-foreground">
                {r.title}
              </h3>
              <div className="mt-1 font-meme text-sm text-accent">
                {r.meta}
              </div>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {r.body}
              </p>
            </MemeCard>
          ))}
        </div>
      </section>

      {/* Table */}
      <section className="border-y border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHeading kicker="THE HALL OF SHAME" tone="warning">
            POLYMARKET'S GREATEST HITS
            <span className="block text-primary text-glow-primary">
              (OF MANIPULATION)
            </span>
          </SectionHeading>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            This is just a taste of the market abuses that fuel our fire. The
            $UMAD community is constantly monitoring, documenting, and
            exposing. If you know of more, join the Division and share the
            intel!
          </p>
          <div className="mt-10">
            <ManipulationTable />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <NeonButton to="/community" variant="primary">
              SUBMIT INTEL
            </NeonButton>
            <NeonButton to="/how-to-buy" variant="warning">
              GET $UMAD
            </NeonButton>
          </div>
        </div>
      </section>

      {/* Why this keeps happening */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading kicker="ROOT CAUSE" tone="primary">
          WHY THIS KEEPS
          <span className="block text-warning text-glow-warning">
            HAPPENING.
          </span>
        </SectionHeading>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="border border-warning/60 bg-warning/5 p-6 leading-relaxed text-muted-foreground">
            <p>
              The structural rot lives in UMA's{" "}
              <span className="text-foreground">
                Data Verification Mechanism
              </span>{" "}
              (DVM). UMA holders are financially incentivized to vote with the
              majority — so a whale sitting on a massive chunk of the
              circulating supply can vote dishonestly to save a multi-million
              dollar Polymarket position. The bet's payout vastly outweighs any
              temporary dip in the UMA token price.
            </p>
            <p className="mt-4">
              An analysis by{" "}
              <a
                href="https://www.wsj.com/finance/polymarket-bet-disputes-fb1b8c6a"
                target="_blank"
                rel="noreferrer"
                className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                The Wall Street Journal
              </a>{" "}
              revealed that in nearly{" "}
              <span className="font-meme text-warning">20%</span> of reviewed
              disputes, the accounts casting the deciding UMA votes held
              financial bets in that exact same market. That's not an oracle —
              that's a casino with the dealer holding your cards.
            </p>
          </div>
          <div className="border border-primary/60 bg-card/60 p-6 shadow-glow-primary">
            <div className="font-meme text-sm tracking-widest text-muted-foreground">
              // THE NUMBERS
            </div>
            <dl className="mt-4 space-y-5">
              <div>
                <dt className="font-meme text-xs tracking-widest text-muted-foreground">
                  DISPUTES WITH CONFLICTED VOTERS
                </dt>
                <dd className="mt-1 font-display text-4xl text-warning text-glow-warning">
                  ~20%
                </dd>
              </div>
              <div>
                <dt className="font-meme text-xs tracking-widest text-muted-foreground">
                  CLAVICULAR POOL CAPTURED
                </dt>
                <dd className="mt-1 font-display text-4xl text-primary text-glow-primary">
                  ~$16M
                </dd>
              </div>
              <div>
                <dt className="font-meme text-xs tracking-widest text-muted-foreground">
                  UMA STAKED BY ONE ADDRESS
                </dt>
                <dd className="mt-1 font-display text-4xl text-accent text-glow-accent">
                  1.3M
                </dd>
              </div>
              <div>
                <dt className="font-meme text-xs tracking-widest text-muted-foreground">
                  UKRAINE MARKET ODDS FLIP
                </dt>
                <dd className="mt-1 font-display text-4xl text-warning text-glow-warning">
                  9% → 100%
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </article>
  );
}
