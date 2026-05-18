import { useState } from "react";
import { Copy, Check } from "lucide-react";

const ADDRESS = "[Insert $UMAD Contract Address Here]";

export function ContractAddress() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* noop */
    }
  };

  return (
    <div className="border border-primary/60 bg-card/60 p-5 shadow-glow-primary">
      <div className="font-meme text-sm tracking-widest text-muted-foreground">
        // OFFICIAL $UMAD CONTRACT
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <code className="block flex-1 overflow-x-auto break-all font-meme text-base text-primary sm:text-lg">
          {ADDRESS}
        </code>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 border border-primary bg-primary px-3 py-2 font-display text-xs tracking-widest text-primary-foreground hover:bg-primary/85"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "COPIED" : "COPY"}
        </button>
      </div>
      <p className="mt-2 font-meme text-sm text-warning">
        Placeholder — replace with the real address at launch.
      </p>
    </div>
  );
}
