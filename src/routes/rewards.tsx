import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Gift, Lock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ActivityList, ChestVisual, RewardEmblem } from "@/components/bf/collection";
import { DemoLabel, PageIntro, ProgressBar, Reveal } from "@/components/bf/primitives";
import { REWARDS } from "@/lib/data";
import { rewardStatus } from "@/lib/demo-utils";
import { pageHead } from "@/lib/page-head";
import { levelFromXp } from "@/lib/progress";
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/rewards")({
  head: () => pageHead("Reward Chest", "Open Reward Chests, unlock badges and certificates, and track your BREATHE FORWARD collection."),
  component: Rewards,
});

function Rewards() {
  const { state, chestsAvailable, openChest, claimReward } = useDemo();
  const [phase, setPhase] = useState<"idle" | "opening" | "opened">("idle");
  const [loot, setLoot] = useState<{ label: string; xp: number } | null>(null);
  const lv = levelFromXp(state.xp);
  const history = state.history.filter((h) => h.kind === "reward" || h.kind === "chest");

  const open = () => {
    if (!chestsAvailable || phase === "opening") return;
    setPhase("opening");
    window.setTimeout(() => { const result = openChest(); setLoot(result); setPhase("opened"); }, 900);
  };

  return <>
    <PageIntro eyebrow="Rewards · Reward Chest" title={<>Celebrate every<br />clean-air step.</>}
      aside={<div className="rounded-3xl surface-dark-glass p-6"><p className="eyebrow text-cyan">Your reward power</p><p className="mt-2 font-display text-5xl text-reward">{state.xp.toLocaleString("en-US")}</p><p className="text-sm text-on-dark-muted">XP · Level {lv.level}</p><ProgressBar value={lv.pct} tone="reward" className="mt-5 bg-ocean" /></div>}>
      Earn a Reward Chest each time you level up. Badges and certificates unlock as your XP grows.
    </PageIntro>

    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="relative overflow-hidden rounded-[2rem] bg-hero p-7 text-center text-on-dark md:p-10">
        <div className="absolute inset-0 grid-lines opacity-50" />
        <div className="relative"><p className="eyebrow text-cyan">{chestsAvailable ? "Ready to open" : "Next chest"}</p>
          <div className="my-6 grid place-items-center"><ChestVisual opening={phase === "opening"} opened={phase === "opened"} /></div>
          <p className="font-display text-4xl">{chestsAvailable}</p><p className="text-sm text-on-dark-muted">{chestsAvailable === 1 ? "chest available" : "chests available"}</p>
          <Button variant="reward" size="xl" className="mt-6" disabled={!chestsAvailable || phase === "opening"} onClick={open}><Gift /> {phase === "opening" ? "Opening..." : "Open Reward Chest"}</Button>
          {!chestsAvailable && <p className="mt-4 text-sm text-on-dark-muted">Reach Level {lv.level + 1} with {lv.needed - lv.into} more XP. <Link to="/missions" className="text-cyan underline">Find a mission</Link></p>}
        </div>
      </div>
      <div>
        <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow text-primary">Reward collection</p><h2 className="mt-2 text-3xl font-semibold">Unlock, claim, keep.</h2></div><DemoLabel>Merch is illustrative</DemoLabel></div>
        <div className="mt-6 space-y-3">
          {REWARDS.map((r, i) => { const status = rewardStatus(r, state.xp, state.claimed); return <Reveal key={r.id} delay={i * 50}>
            <article className={cn("flex items-center gap-4 rounded-2xl border p-4 transition-all", status === "available" ? "border-reward bg-card shadow-soft" : status === "claimed" ? "bg-ice/70" : "bg-muted/60")}>
              <RewardEmblem kind={r.kind} className={cn(status === "locked" && "grayscale opacity-50")} />
              <div className="min-w-0 flex-1"><p className="eyebrow text-muted-foreground">{r.kind} · {r.xp.toLocaleString("en-US")} XP</p><h3 className="mt-1 font-display text-base">{r.name}</h3><p className="mt-1 text-sm text-muted-foreground">{r.description}</p>
                {status === "locked" && <ProgressBar value={(state.xp / r.xp) * 100} className="mt-3 h-1.5" />}</div>
              {status === "available" ? <Button variant="reward" onClick={() => claimReward(r.id)}>Claim</Button> : <span className={cn("inline-flex shrink-0 items-center gap-1 text-xs font-semibold", status === "claimed" ? "text-success" : "text-muted-foreground")}>{status === "claimed" ? <><Check className="h-4 w-4" /> Claimed</> : <><Lock className="h-4 w-4" /> Locked</>}</span>}
            </article></Reveal>; })}
        </div>
      </div>
    </section>

    <section className="bg-ice/60"><div className="mx-auto max-w-4xl px-5 py-14 md:px-8"><p className="eyebrow text-primary">Reward history</p><div className="mt-5 rounded-3xl border bg-card px-6"><ActivityList items={history} empty="No rewards opened yet. Level up to unlock your first Reward Chest." /></div></div></section>

    <Dialog open={phase === "opened"} onOpenChange={(o) => !o && setPhase("idle")}>
      <DialogContent className="text-center"><DialogHeader className="items-center"><Sparkles className="h-8 w-8 text-reward" /><DialogTitle className="font-display text-2xl">Chest opened!</DialogTitle><DialogDescription>{loot ? `You found ${loot.label}. Your XP has been updated.` : "This chest is no longer available."}</DialogDescription></DialogHeader><DialogFooter><Button onClick={() => setPhase("idle")}>Back to rewards</Button></DialogFooter></DialogContent>
    </Dialog>
  </>;
}