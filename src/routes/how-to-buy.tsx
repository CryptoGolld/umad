import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StepCard } from "@/components/buy/StepCard";
import { ContractAddress } from "@/components/buy/ContractAddress";
import { NeonButton } from "@/components/shared/NeonButton";
import { PUMP_FUN_URL } from "@/lib/launch";
import flushImg from "@/assets/umad-flush.png";

export const Route = createFileRoute("/how-to-buy")({
  component: HowToBuyPage,
  head: () => ({
    meta: [
      { title: "How to Get $UMAD — Join the Division on pump.fun" },
      {
        name: "description",
        content:
          "Four steps to load your war chest on Solana: get a Phantom wallet, fund it with SOL, connect on pump.fun, and ape into $UMAD.",
      },
      { property: "og:title", content: "How to Get $UMAD on pump.fun" },
      {
        property: "og:description",
        content: "Wallet, SOL, pump.fun, ape. Join the UMA Market Abuse Division.",
      },
      { property: "og:url", content: "/how-to-buy" },
    ],
    links: [{ rel: "canonical", href: "/how-to-buy" }],
  }),
});

function HowToBuyPage() {
  return (
    <article>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <SectionHeading kicker="FILE 03 / ENLIST" tone="primary">
              READY TO GET $UMAD?
              <span className="block text-warning text-glow-warning">
                JOIN THE DIVISION ON PUMP.FUN!
              </span>
            </SectionHeading>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              You've seen the truth. You're probably fuming. Good. Now turn
              that rage into action! We are live on the Solana blockchain. Here
              is how to get your hands on some $UMAD and join the fight.
            </p>
            <div className="mt-8">
              <ContractAddress showPumpLink />
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-chaos opacity-20 blur-3xl" />
            <img
              src={flushImg}
              alt="$UMAD mascot flushing the Polymarket logo down a graffitied toilet"
              className="relative w-full border border-primary/40 shadow-glow-primary"
            />
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading kicker="FOUR-STEP PROTOCOL" tone="accent">
          LOAD YOUR WAR CHEST.
        </SectionHeading>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <StepCard step={1} title="Get a Solana Wallet, Degenerate!">
            You'll need a Solana wallet like{" "}
            <span className="text-foreground">Phantom</span> or{" "}
            <span className="text-foreground">Solflare</span>. If you don't
            have one, download the extension and secure your seed phrase.
          </StepCard>
          <StepCard step={2} title="Fund Your War Chest with SOL">
            Load up your wallet with some{" "}
            <span className="text-foreground">Solana (SOL)</span>. You can buy
            it from any major exchange and send it to your Phantom or Solflare
            address. Think of it as buying ammo for the truth-cannon.
          </StepCard>
          <StepCard step={3} title="Head to the Trenches (pump.fun)">
            We are live on{" "}
            <a
              href={PUMP_FUN_URL}
              target="_blank"
              rel="noreferrer"
              className="text-foreground underline decoration-primary/60 underline-offset-2 hover:text-primary"
            >
              pump.fun
            </a>
            . Click below to go directly to our launch page. Connect your wallet.
            <div className="mt-4">
              <NeonButton href={PUMP_FUN_URL} variant="primary">
                GO TO PUMP.FUN
              </NeonButton>
            </div>
          </StepCard>
          <StepCard step={4} title="Ape into $UMAD!">
            Verify our official contract address (CA), then enter the amount
            of SOL you want to spend, hit buy, and welcome to the Division!
            <div className="mt-4">
              <ContractAddress />
            </div>
          </StepCard>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <NeonButton href={PUMP_FUN_URL} variant="primary" size="lg">
            GO TO PUMP.FUN
          </NeonButton>
          <NeonButton to="/community" variant="outline" size="lg">
            JOIN THE WAR ROOM
          </NeonButton>
        </div>

        {/* Disclaimer */}
        <div className="mt-16 border border-warning/60 bg-warning/5 p-6">
          <div className="font-meme text-lg text-warning">// DISCLAIMER</div>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            This is a memecoin on pump.fun. It's volatile. It's risky. You
            could lose all your funds. Do your own damn research (DYOR). We're
            here for the memes and the message, not guaranteed gains. Don't
            invest more than you're willing to lose. Seriously.{" "}
            <span className="font-meme text-warning">U Mad?</span> Don't say we
            didn't warn ya. Don't get{" "}
            <span className="font-meme text-accent">UMA'd</span> twice.
          </p>
        </div>
      </section>
    </article>
  );
}
