import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MemeCard } from "@/components/shared/MemeCard";
import { NeonButton } from "@/components/shared/NeonButton";
import { Send, Twitter, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/community")({
  component: CommunityPage,
  head: () => ({
    meta: [
      { title: "Community — The Oracle of the People | $UMAD" },
      {
        name: "description",
        content:
          "Join the UMA Market Abuse Division on Telegram, Twitter/X, and Discord. The eyes, ears, and collective brain exposing market abuse.",
      },
      { property: "og:title", content: "$UMAD Community — Oracle of the People" },
      {
        property: "og:description",
        content: "Real-time intel, meme drops, and strategic discussions. The Division never sleeps.",
      },
      { property: "og:url", content: "/community" },
    ],
    links: [{ rel: "canonical", href: "/community" }],
  }),
});

const socials = [
  {
    name: "Telegram",
    handle: "The War Room",
    desc: "Real-time intel, meme drops, and strategic discussions.",
    href: "https://t.me/umadmeme",
    Icon: Send,
    tone: "accent" as const,
  },
  {
    name: "Twitter (X)",
    handle: "The Propaganda Machine",
    desc: "Daily doses of Polymarket roasting and truth bombs.",
    href: "https://x.com/TNextGem",
    Icon: Twitter,
    tone: "primary" as const,
  },
  {
    name: "Discord",
    handle: "The Command Center",
    desc: "Deeper dives, community events, and direct comms with fellow agents.",
    href: "https://discord.gg/wVbaCVGGtw",
    Icon: MessageCircle,
    tone: "warning" as const,
  },
];

function CommunityPage() {
  return (
    <article>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
          <SectionHeading kicker="FILE 04 / SIGNAL" tone="primary">
            THE ORACLE OF
            <span className="block text-warning text-glow-warning">
              THE PEOPLE.
            </span>
          </SectionHeading>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Where the real action happens. The UMA Market Abuse Division is
            powered by its community. We're the eyes, the ears, and the
            collective brain exposing market abuse. Join us, share your intel,
            and amplify the truth!
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <MemeCard tone={s.tone} className="h-full">
                <div className="flex items-start gap-4">
                  <div className="border border-primary/60 bg-primary/10 p-3 text-primary shadow-glow-primary">
                    <s.Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="font-meme text-sm tracking-widest text-muted-foreground">
                      // CHANNEL
                    </div>
                    <h3 className="mt-1 font-display text-2xl text-foreground transition group-hover:text-primary">
                      {s.name}
                    </h3>
                    <div className="font-meme text-base text-warning">
                      {s.handle}
                    </div>
                    <p className="mt-3 text-muted-foreground">{s.desc}</p>
                    <div className="mt-5 font-meme text-sm text-primary">
                      OPEN CHANNEL →
                    </div>
                  </div>
                </div>
              </MemeCard>
            </a>
          ))}
        </div>

        <div className="mt-16 border border-primary/60 bg-card/60 p-8 text-center shadow-glow-primary">
          <div className="font-meme text-base tracking-widest text-muted-foreground">
            // RECRUITMENT OPEN
          </div>
          <h3 className="mt-2 font-display text-3xl text-primary text-glow-primary sm:text-4xl">
            THE DIVISION NEEDS AGENTS.
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Got receipts? Spotted manipulation? Been{" "}
            <span className="font-meme text-accent">UMA'd</span>? Bring it to
            the war room. Every agent makes the oracle stronger.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <NeonButton to="/how-to-buy" variant="primary">
              GET $UMAD
            </NeonButton>
            <NeonButton to="/hall-of-shame" variant="outline">
              REVIEW EVIDENCE
            </NeonButton>
          </div>
        </div>
      </section>
    </article>
  );
}
