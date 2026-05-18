import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { to: "/", label: "HOME" },
  { to: "/about", label: "WHAT IS $UMAD?" },
  { to: "/hall-of-shame", label: "HALL OF SHAME" },
  { to: "/how-to-buy", label: "HOW TO BUY" },
  { to: "/community", label: "COMMUNITY" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <span className="font-display text-2xl text-primary text-glow-primary leading-none">
            $UMAD
          </span>
          <span className="hidden font-meme text-sm text-muted-foreground sm:inline">
            // M.A.D.
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-primary text-glow-primary" }}
              className="px-3 py-2 font-display text-sm tracking-widest text-muted-foreground transition hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/how-to-buy"
            className="hidden border border-primary bg-primary px-4 py-2 font-display text-sm tracking-widest text-primary-foreground transition hover:bg-primary/80 shadow-glow-primary sm:inline-block"
          >
            GET $UMAD
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="flex flex-col p-4">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-primary" }}
                className="border-b border-border py-3 font-display tracking-widest text-foreground hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/how-to-buy"
              onClick={() => setOpen(false)}
              className="mt-4 border border-primary bg-primary px-4 py-3 text-center font-display tracking-widest text-primary-foreground"
            >
              GET $UMAD
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
