import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, RotateCcw, Save, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { LogoUploader } from "@/components/bf/brand";
import { ActivityList, RewardEmblem } from "@/components/bf/collection";
import { CountUp, PageIntro, ProgressBar, UserAvatar } from "@/components/bf/primitives";
import { AVATAR_COLORS, MISSIONS } from "@/lib/data";
import { collectedRewards } from "@/lib/demo-utils";
import { pageHead } from "@/lib/page-head";
import { levelFromXp, levelTitle } from "@/lib/progress";
import { journeyStats, useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/profile")({
  head: () => pageHead("Your Profile", "Manage your BREATHE FORWARD profile, achievements, participation history, settings and brand logo."),
  component: Profile,
});

function Profile() {
  const { state, setProfile, reset, say } = useDemo();
  const [name, setName] = useState(state.name);
  useEffect(() => setName(state.name), [state.name]);
  const lv = levelFromXp(state.xp);
  const j = journeyStats(state.lessons);
  const completed = MISSIONS.filter((m) => state.missions[m.id] === "done");
  const rewards = collectedRewards(state.claimed);
  const trimmed = name.trim();

  const saveName = () => {
    if (trimmed.length < 2 || trimmed.length > 32) return;
    setProfile({ name: trimmed });
    say(`Nice to meet you, ${trimmed.split(" ")[0]}! Your profile is updated.`, "happy");
  };

  return <>
    <PageIntro eyebrow={`Profile · ${levelTitle(lv.level)}`} title={state.name}
      aside={<div className="flex items-center gap-5 rounded-3xl surface-dark-glass p-6"><UserAvatar name={state.name} color={state.avatar} size={88} /><div className="flex-1"><p className="font-display text-4xl">Level {lv.level}</p><p className="text-sm text-on-dark-muted">{state.xp.toLocaleString("en-US")} XP</p><ProgressBar value={lv.pct} className="mt-3 bg-ocean" /></div></div>}>
      Your clean-air story: what you learned, what you did and what you have collected so far.
    </PageIntro>

    <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border bg-border md:grid-cols-4">{[[state.xp, "Total XP"], [j.done, "Lessons learned"], [completed.length, "Missions done"], [rewards.length, "Rewards collected"]].map(([v, l]) => <div key={l} className="bg-card p-6"><p className="font-display text-4xl"><CountUp value={Number(v)} /></p><p className="mt-1 text-sm text-muted-foreground">{l}</p></div>)}</div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-3xl border bg-card p-6 md:p-8"><div className="flex items-end justify-between"><div><p className="eyebrow text-primary">Overall journey</p><h2 className="mt-2 text-3xl font-semibold">{Math.round(j.pct)}% explored</h2></div><Link to="/explore" className="text-sm font-semibold text-primary hover:underline">Continue</Link></div><ProgressBar value={j.pct} className="mt-6" /><p className="mt-3 text-sm text-muted-foreground">{j.worldsDone} of 7 worlds complete · {j.done} of {j.total} lessons</p>
          <h3 className="mt-9 font-display text-lg">Completed missions</h3>{completed.length ? <ul className="mt-4 grid gap-2 sm:grid-cols-2">{completed.map((m) => <li key={m.id} className="flex items-center gap-2 rounded-xl bg-muted p-3 text-sm"><Check className="h-4 w-4 text-success" />{m.title}</li>)}</ul> : <p className="mt-3 text-sm text-muted-foreground">No missions completed yet. <Link to="/missions" className="text-primary underline">Start a real-world mission</Link>.</p>}
        </article>
        <article className="rounded-3xl bg-navy p-6 text-on-dark md:p-8"><p className="eyebrow text-cyan">Achievements & badges</p>{rewards.length ? <div className="mt-6 space-y-4">{rewards.map((r) => <div key={r.id} className="flex items-center gap-4"><RewardEmblem kind={r.kind} className="h-12 w-12 text-sky" /><div><p className="font-semibold">{r.name}</p><p className="text-xs text-on-dark-muted">{r.kind}</p></div></div>)}</div> : <p className="mt-6 text-on-dark-muted">Claim your first reward to start a collection.</p>}<Button asChild variant="glass" className="mt-7"><Link to="/rewards">View all rewards</Link></Button></article>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="rounded-3xl border bg-card p-6 md:p-8"><p className="eyebrow text-primary">Settings</p><h2 className="mt-2 text-2xl font-semibold">Make it yours</h2>
          <div className="mt-6 space-y-2"><Label htmlFor="profile-name">Display name</Label><div className="flex gap-2"><Input id="profile-name" value={name} maxLength={32} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && saveName()} /><Button onClick={saveName} disabled={trimmed.length < 2 || trimmed === state.name}><Save /> Save</Button></div>{trimmed.length < 2 && <p className="text-xs text-destructive">Use at least 2 characters.</p>}</div>
          <fieldset className="mt-7"><legend className="text-sm font-medium">Avatar colour</legend><div className="mt-3 flex flex-wrap gap-3">{AVATAR_COLORS.map((_, i) => <button key={i} onClick={() => setProfile({ avatar: i })} aria-label={`Avatar colour ${i + 1}`} aria-pressed={state.avatar === i} className={cn("rounded-full p-1 transition-transform hover:scale-105", state.avatar === i && "ring-2 ring-electric")}><UserAvatar name={state.name} color={i} size={44} /></button>)}</div></fieldset>
          <div className="mt-7 flex items-center justify-between gap-4 rounded-2xl bg-muted p-4"><Label htmlFor="buddy-tips"><span className="block">Breathe Buddy tips</span><span className="mt-1 block text-xs font-normal text-muted-foreground">Show helpful companion messages.</span></Label><Switch id="buddy-tips" checked={state.buddyTips} onCheckedChange={(v) => setProfile({ buddyTips: v })} /></div>
          <Button variant="outline" className="mt-6" onClick={() => { if (window.confirm("Reset all demo progress? Your uploaded logo will stay.")) reset(); }}><RotateCcw /> Reset demo progress</Button>
        </article>
        <article className="rounded-3xl border bg-card p-6 md:p-8"><div className="flex items-center justify-between"><div><p className="eyebrow text-primary">Participation history</p><h2 className="mt-2 text-2xl font-semibold">Recent activity</h2></div><Target className="h-6 w-6 text-primary" /></div><div className="mt-3 max-h-[440px] overflow-auto pr-2"><ActivityList items={state.history} /></div></article>
      </div>

      <article id="brand" className="mt-8 rounded-3xl border bg-card p-6 md:p-8"><p className="eyebrow text-primary">Brand customisation</p><h2 className="mb-6 mt-2 text-2xl font-semibold">Your logo</h2><LogoUploader /></article>
    </section>
  </>;
}