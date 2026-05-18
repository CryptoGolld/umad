import { Link } from "@tanstack/react-router";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "What is $UMAD?" },
  { to: "/hall-of-shame", label: "Hall of Shame" },
  { to: "/how-to-buy", label: "How to Buy" },
  { to: "/community", label: "Community" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
          <div>
            <div className="font-display text-3xl text-primary text-glow-primary">
              $UMAD
            </div>
            <p className="mt-2 max-w-md font-meme text-lg text-warning">
              POLYMARKET IS TRASH.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="font-display text-sm tracking-widest text-muted-foreground hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>
            © 2026 UMA Market Abuse Division. All Rights Reserved. Polymarket is
            Trash.
          </p>
          <p className="mt-4 leading-relaxed">
            <span className="font-semibold text-foreground">Disclaimer:</span>{" "}
            $UMAD is a memecoin for entertainment and protest purposes. It is
            highly speculative and carries significant risk, including the
            potential loss of all invested capital. This website and its content
            are not financial advice. Always conduct your own research (DYOR)
            and consult with a qualified financial professional before making
            any investment decisions. We are not affiliated with, endorsed by,
            or responsible for the actions of Polymarket or UMA. Our views are
            our own, and they are that Polymarket is trash.
          </p>
        </div>
      </div>
    </footer>
  );
}
