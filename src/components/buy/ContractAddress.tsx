import { useState } from "react";
import { Copy, Check } from "lucide-react";

import { NeonButton } from "@/components/shared/NeonButton";
import { PUMP_FUN_URL, UMAD_CONTRACT_ADDRESS } from "@/lib/launch";

type ContractAddressProps = {
  showPumpLink?: boolean;
};

export function ContractAddress({ showPumpLink = false }: ContractAddressProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(UMAD_CONTRACT_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* noop */
    }
  };

  return (
    <div className="border border-primary/60 bg-card/60 p-5 shadow-glow-primary">
      {showPumpLink && (
        <div className="mb-5 border-b border-border pb-5">
          <NeonButton href={PUMP_FUN_URL} variant="primary" size="lg">
            GO TO PUMP.FUN
          </NeonButton>
        </div>
      )}
      <div className="font-meme text-sm tracking-widest text-muted-foreground">
        // OFFICIAL $UMAD CONTRACT
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <code className="block flex-1 overflow-x-auto break-all font-meme text-base text-primary sm:text-lg">
          {UMAD_CONTRACT_ADDRESS}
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
    </div>
  );
}
