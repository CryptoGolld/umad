import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-8xl text-primary text-glow-primary">404</h1>
        <h2 className="mt-4 font-display text-2xl text-foreground">U LOST, DEGEN?</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This page got rugged. Like a Polymarket resolution.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center border border-primary bg-primary px-5 py-2.5 font-display tracking-widest text-primary-foreground transition hover:bg-primary/80 shadow-glow-primary"
          >
            BACK TO HQ
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl text-warning text-glow-warning">
          SYSTEM REKT
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something blew up. Probably a Polymarket oracle. Try again.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center border border-primary bg-primary px-4 py-2 font-display tracking-widest text-primary-foreground transition hover:bg-primary/80"
          >
            RETRY
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-border bg-transparent px-4 py-2 font-display tracking-widest text-foreground transition hover:bg-secondary"
          >
            GO HOME
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "$UMAD — UMA Market Abuse Division" },
      {
        name: "description",
        content:
          "U MAD, Polymarket? We are. $UMAD is the decentralized truth-squad exposing UMA whale manipulation, insider trading, and rigged oracle resolutions.",
      },
      { name: "theme-color", content: "#121212" },
      { property: "og:site_name", content: "$UMAD — UMA Market Abuse Division" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@TNextGem" },
      { property: "og:title", content: "$UMAD — UMA Market Abuse Division" },
      { name: "twitter:title", content: "$UMAD — UMA Market Abuse Division" },
      { name: "description", content: "UMA Market Defenders ($UMAD) is a memecoin website exposing alleged market manipulation on prediction platforms." },
      { property: "og:description", content: "UMA Market Defenders ($UMAD) is a memecoin website exposing alleged market manipulation on prediction platforms." },
      { name: "twitter:description", content: "UMA Market Defenders ($UMAD) is a memecoin website exposing alleged market manipulation on prediction platforms." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0ece5d5d-9715-40c5-be6d-765bf9fc90ff/id-preview-dfa14390--3c1321ae-0aa3-4e06-8e6e-2c22db8b5f2f.lovable.app-1779026276533.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0ece5d5d-9715-40c5-be6d-765bf9fc90ff/id-preview-dfa14390--3c1321ae-0aa3-4e06-8e6e-2c22db8b5f2f.lovable.app-1779026276533.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&family=VT323&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "UMA Market Abuse Division",
          alternateName: "$UMAD",
          description:
            "Decentralized force exposing market manipulation in prediction markets.",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
