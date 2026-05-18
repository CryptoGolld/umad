type Row = {
  market: string;
  date: string;
  type: string;
  impact: string;
};

const rows: Row[] = [
  {
    market: "Ukraine–Trump Critical Minerals Deal",
    date: "Mar 24–25, 2025",
    type: "UMA Whale Governance Attack",
    impact:
      "Odds ripped from 9% to 100% with no signed agreement. 5M UMA split across 3 wallets (~25% of active voting power) forced 'Yes.' Polymarket itself called it an 'unprecedented governance attack' — and still refused refunds.",
  },
  {
    market: "Zelenskyy Suit Market",
    date: "Jun 2025",
    type: "Conflict-of-Interest Vote",
    impact:
      "Photo and video reality said one thing; large UMA holders with opposing positions in the same market used concentrated voting weight to rewrite the resolution in favor of their own book.",
  },
  {
    market: "Trump Declassifies UFO Files",
    date: "Late 2025",
    type: "Last-Minute Oracle Override",
    impact:
      "No declassification ever happened. A last-minute concentrated UMA bloc flipped the tracking-'No' market to 'Yes,' pocketing the payout and leaving organic 'No' bettors empty-handed.",
  },
  {
    market: "Clavicular Pregnancy Market",
    date: "Apr 30, 2026",
    type: "$16M Whale Dispute Capture",
    impact:
      "Streamer Braden Eric Peters ('Clavicular') made an unverified, widely-debunked pregnancy claim 10 days into a relationship. A single address staking 1.3M UMA forced 'Yes' to protect ~$16M in pool volume.",
  },
];

export function ManipulationTable() {
  return (
    <div className="overflow-x-auto border border-border bg-card/40">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-border bg-background/60">
          <tr>
            {["Market / Event", "Date", "Manipulation Type", "Impact / Notes"].map((h) => (
              <th
                key={h}
                className="px-4 py-3 font-display tracking-widest text-primary"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={r.market}
              className={`border-b border-border/60 align-top transition hover:bg-warning/5 ${
                i % 2 === 0 ? "bg-transparent" : "bg-background/40"
              }`}
            >
              <td className="px-4 py-4 font-semibold text-foreground">{r.market}</td>
              <td className="px-4 py-4 font-meme text-base text-accent">{r.date}</td>
              <td className="px-4 py-4">
                <span className="inline-block border border-warning/60 bg-warning/10 px-2 py-1 text-xs font-semibold text-warning">
                  {r.type.toUpperCase()}
                </span>
              </td>
              <td className="px-4 py-4 text-muted-foreground">{r.impact}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
