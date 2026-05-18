import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MemeCard } from "@/components/shared/MemeCard";
import { NeonButton } from "@/components/shared/NeonButton";
import trustUsImg from "@/assets/umad-trust-us.png";
import consoleImg from "@/assets/umad-override-console.png";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "What is $UMAD? — The Doctrine & The Lore" },
      {
        name: "description",
        content:
          "Welcome to the UMA Market Abuse Division. Learn what $UMAD is, the wordplay behind it, and the origin story born from Polymarket's broken promises.",
      },
      { property: "og:title", content: "What is $UMAD? — The Doctrine" },
      {
        property: "og:description",
        content:
          "A movement against UMA whale manipulation and Polymarket's rigged oracles. Born from rage. Powered by memes.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function AboutPage() {
  return (
    <article>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <SectionHeading kicker="FILE 01 / DOCTRINE" tone="primary">
              WHAT IN THE DEFI IS $UMAD?
              <span className="block text-warning text-glow-warning">
                (AND WHY U MAD?)
              </span>
            </SectionHeading>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Welcome, fellow degens and truth-seekers! You've probably heard
                the whispers, seen the charts, and felt the sting of rigged
                markets. You're probably asking,{" "}
                <span className="font-meme text-warning">"U Mad?"</span> And
                the answer is a resounding{" "}
                <span className="font-display text-primary text-glow-primary">
                  YES!
                </span>{" "}
                We are $UMAD, the UMA Market Abuse Division.
              </p>
              <p>
                This isn't just another memecoin. This is a movement. A digital
                uprising against the shady practices, the insider trading, and
                the blatant UMA whale manipulation that has turned prediction
                markets like Polymarket into a joke. We're here to reclaim the
                narrative, expose the fraud, and make sure no one ever asks
                "U Mad?" about a rigged market again.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-chaos opacity-20 blur-3xl" />
            <img
              src={trustUsImg}
              alt="$UMAD agent spraying a red X across a Polymarket 'Trust Us' billboard while a mob of troll-face followers raises fists"
              className="relative w-full border border-primary/40 shadow-glow-primary"
            />
          </div>
        </div>
      </section>

      {/* Wordplay */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading kicker="WORDPLAY EXPLAINED" tone="accent">
          TRIPLE ENTENDRE,
          <br />
          ONE MISSION.
        </SectionHeading>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <MemeCard tone="primary">
            <div className="font-meme text-3xl text-primary text-glow-primary">
              $UMAD
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              A triple entendre! It's the classic internet meme, asking if
              you're angry about something. In our case, it's about Polymarket's
              shenanigans. But it also cleverly incorporates{" "}
              <span className="text-foreground">UMA</span>, the oracle system at
              the heart of their controversies, and the{" "}
              <span className="text-foreground">Market Abuse Division</span> —
              because that's exactly what we are: a decentralized force against
              market abuse.
            </p>
          </MemeCard>
          <MemeCard tone="warning">
            <div className="font-meme text-3xl text-warning text-glow-warning">
              M.A.D.
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              <span className="text-foreground">Market Abuse Division.</span>{" "}
              We're not just mad; we're organized. We're a division, a
              collective, a legion of truth-tellers dedicated to shining a
              spotlight on the dark corners of prediction markets.
            </p>
          </MemeCard>
          <MemeCard tone="accent">
            <div className="font-meme text-3xl text-accent text-glow-accent">
              YOU GOT UMA'D
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Ever had a winning bet suddenly flip to a loss because a whale
              decided to flex on the oracle? You didn't just lose —{" "}
              <span className="text-foreground">you got UMA'd.</span> Just like
              getting played, rugged, or scammed, getting{" "}
              <span className="font-meme text-accent">"UMA'd"</span> is the
              ultimate disrespect. We are here to make sure no one gets UMA'd
              ever again.
            </p>
          </MemeCard>
        </div>
      </section>

      {/* Lore */}
      <section className="border-y border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="relative order-2 lg:order-1">
            <img
              src={consoleImg}
              alt="The $UMAD agent at an override console exposing manipulated Polymarket resolutions on multiple monitors"
              className="w-full border border-warning/40 shadow-glow-warning"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading kicker="FILE 02 / GENESIS" tone="warning">
              BORN FROM THE RUBBLE OF BROKEN PROMISES
            </SectionHeading>
            <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
              <p>
                Once upon a time, in the not-so-distant past of 2026, prediction
                markets were supposed to be the future. Decentralized, fair,
                transparent. Then came Polymarket, and with it, the dark arts of
                market manipulation. Insider trading became the norm, oracle
                resolutions were as clear as mud, and the UMA whales started
                flexing their financial muscles, flipping outcomes faster than
                you can say <span className="font-meme text-warning">"rekt."</span>
              </p>
              <p>
                The community was left holding the bag, watching their honest
              bets get wiped out by unseen forces. The air was thick with
              frustration. The question echoed across forums and DMs:{" "}
              <span className="font-meme text-warning">"U Mad?"</span> —
              right after every poor degen had to admit they'd just been{" "}
              <span className="font-meme text-accent">UMA'd</span>. From that
              collective rage, from the ashes of broken trust, the
                UMA Market Abuse Division ($UMAD) rose. We are the people's
                oracle, the decentralized truth-squad, here to remind Polymarket
                that the internet never forgets, and the degens are always
                watching.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <NeonButton to="/hall-of-shame" variant="warning">
                SEE THE EVIDENCE
              </NeonButton>
              <NeonButton to="/how-to-buy" variant="outline">
                ENLIST
              </NeonButton>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
