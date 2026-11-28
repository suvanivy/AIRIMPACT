import { Award, Gift, ScrollText, Sparkles, History } from "lucide-react";
import type { Reward } from "@/lib/data";
import type { HistoryItem } from "@/lib/store";
import { cn } from "@/lib/utils";

export function RewardEmblem({ kind, className }: { kind: Reward["kind"]; className?: string }) {
  const Icon = kind === "Badge" ? Award : kind === "Certificate" ? ScrollText : Gift;
  return <span className={cn("grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-reward/60 bg-reward/15 text-ocean", className)}><Icon className="h-8 w-8" /></span>;
}

export function ChestVisual({ opening = false, opened = false }: { opening?: boolean; opened?: boolean }) {
  return <svg viewBox="0 0 240 180" role="img" aria-label={opened ? "Opened reward chest" : "Reward chest"} className={cn("h-44 w-60 max-w-full", opening && "animate-chest", opened && "animate-pop")}>
    <ellipse cx="120" cy="160" rx="85" ry="10" fill="var(--ocean)" opacity=".15" />
    <path d="M38 81h164v67H38z" fill="var(--ocean)" stroke="var(--sky)" strokeWidth="3" />
    <g className={opened ? "chest-lid-open" : ""}>
      <path d="M38 81V58c0-23 164-23 164 0v23z" fill="var(--electric)" stroke="var(--sky)" strokeWidth="3" />
      <path d="M64 45v36m112-36v36" stroke="var(--reward)" strokeWidth="10" />
    </g>
    <path d="M64 83v65m112-65v65" stroke="var(--reward)" strokeWidth="10" />
    <rect x="103" y="73" width="34" height="39" rx="5" fill="var(--reward)" />
    <path d="M120 82l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="var(--navy)" />
    {opened && <g fill="var(--reward)"><path d="M120 12l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" /><path d="M60 15l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM183 7l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" /></g>}
  </svg>;
}

export function ActivityList({ items, empty = "Your next small step starts a new story. Breathe Buddy is cheering you on." }: { items: HistoryItem[]; empty?: string }) {
  if (!items.length) return <div className="py-10 text-center"><History className="mx-auto h-7 w-7 text-muted-foreground" /><p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">{empty}</p></div>;
  return <ul className="divide-y">{items.map((h) => <li key={h.id} className="flex items-start gap-3 py-4">
    <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-secondary text-primary">{h.kind === "reward" || h.kind === "chest" ? <Gift className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}</span>
    <div className="min-w-0 flex-1"><p className="text-sm font-medium">{h.label}</p><p className="mt-1 text-xs text-muted-foreground">{new Date(h.at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p></div>
    {h.xp > 0 && <span className="shrink-0 font-mono text-xs text-primary">+{h.xp} XP</span>}
  </li>)}</ul>;
}