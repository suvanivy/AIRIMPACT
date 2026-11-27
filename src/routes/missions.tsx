import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Clock, History, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountUp, PageIntro, ProgressBar, Reveal } from "@/components/bf/primitives";
import { challengeProgress, useDemo } from "@/lib/store";
import { CHALLENGES, MISSIONS, type MissionCadence } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/missions")({
  head: () => ({
    meta: [
      { title: "Real-World Missions — BREATHE FORWARD" },
      { name: "description", content: "Daily, weekly and community clean-air missions that turn learning into real action." },
      { property: "og:title", content: "Real-World Missions — BREATHE FORWARD" },
      { property: "og:description", content: "Practical environmental actions with XP and community impact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Missions,
});

const TABS: { id: MissionCadence | "history"; label: string }[] = [
  { id: "daily", label: "Daily" }, { id: "weekly", label: "Weekly" }, { id: "community", label: "Community" }, { id: "history", label: "Completed" },
];

function Missions() {
  const { state, startMission, completeMission } = useDemo();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("daily");
  const done = MISSIONS.filter((m) => state.missions[m.id] === "done");
  const earned = done.reduce((a, m) => a + m.xp, 0);
  const log = state.history.filter((h) => h.kind === "mission");

  return (
    <>
      <PageIntro eyebrow="Missions · Real-world action" title={<>Small actions.<br />Cleaner air.</>}
        aside={<div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl surface-dark-glass p-5"><p className="font-display text-4xl"><CountUp value={done.length} /></p><p className="text-sm text-on-dark-muted">missions done</p></div>
          <div className="rounded-2xl surface-dark-glass p-5"><p className="font-display text-4xl text-reward"><CountUp value={earned} /></p><p className="text-sm text-on-dark-muted">mission XP</p></div>
        </div>}>
        Every mission is a practical action you can do in real life. Start it, do it, then mark it complete.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <div role="tablist" aria-label="Mission types" className="flex gap-1 overflow-x-auto rounded-full border bg-card p-1 sm:inline-flex">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
              className={cn("whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors", tab === t.id ? "bg-navy text-on-dark" : "text-muted-foreground hover:text-foreground")}>
              {t.label}</button>))}
        </div>

        {tab === "history" ? (
          <div className="mt-8 rounded-3xl border bg-card">
            {log.length === 0 ? <p className="p-10 text-center text-muted-foreground">No completed missions yet. Breathe Buddy suggests starting with a daily mission!</p> :
              <ul className="divide-y">{log.map((h) => (
                <li key={h.id} className="flex items-center gap-4 px-6 py-4">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-success/15 text-success"><Check className="h-4 w-4" /></span>
                  <div className="min-w-0 flex-1"><p className="font-medium">{h.label}</p><p className="text-xs text-muted-foreground">{new Date(h.at).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}</p></div>
                  <span className="font-mono text-sm text-primary">+{h.xp} XP</span>
                </li>))}</ul>}
          </div>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {MISSIONS.filter((m) => m.cadence === tab).map((m, i) => {
              const s = state.missions[m.id] ?? "idle";
              return (
                <Reveal key={m.id} delay={i * 60}>
                  <article className={cn("flex h-full flex-col rounded-3xl border p-6 transition-all md:p-7", s === "done" ? "bg-muted/60" : s === "active" ? "border-electric bg-card shadow-glow" : "bg-card hover:shadow-soft")}>
                    <div className="flex items-start justify-between gap-4">
                      <span className={cn("eyebrow inline-flex items-center gap-1.5", s === "done" ? "text-success" : s === "active" ? "text-primary" : "text-muted-foreground")}>
                        {s === "done" ? <><Check className="h-3.5 w-3.5" /> Completed</> : s === "active" ? <><Clock className="h-3.5 w-3.5" /> In progress</> : "Not started"}</span>
                      <span className="rounded-full bg-reward/20 px-3 py-1 font-mono text-xs font-medium text-navy">+{m.xp} XP</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-medium">{m.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{m.description}</p>
                    <p className="mt-3 flex gap-2 text-sm text-ocean"><Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />{m.impact}</p>
                    <div className="mt-auto pt-6">
                      {s === "idle" && <Button onClick={() => startMission(m.id)}><Play /> Start mission</Button>}
                      {s === "active" && <Button variant="reward" onClick={() => completeMission(m.id)}><Check /> Mark complete</Button>}
                      {s === "done" && <p className="text-sm text-muted-foreground">Thank you for taking real action.</p>}
                    </div>
                  </article>
                </Reveal>);
            })}
          </div>
        )}
      </section>

      <section className="bg-navy text-on-dark">
        <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
          <p className="eyebrow text-cyan"><History className="mr-1 inline h-3.5 w-3.5" /> Community challenges</p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold md:text-4xl">Your missions move the whole community.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {CHALLENGES.map((c) => { const pr = challengeProgress(c.id, state.contributions); return (
              <div key={c.id} className="border-t border-sky/20 pt-6">
                <p className="font-display text-3xl"><CountUp value={pr.value} /></p>
                <p className="text-sm text-on-dark-muted">of {c.goal.toLocaleString("en-US")} {c.unit}</p>
                <ProgressBar value={pr.pct} className="mt-4 bg-ocean" />
                <h3 className="mt-5 font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm text-on-dark-muted">{c.description}</p>
                <p className="mt-2 text-xs text-cyan">You contributed {state.contributions[c.id] ?? 0}</p>
              </div>); })}
          </div>
          <p className="mt-10 text-xs text-on-dark-muted">Community totals start from sample figures and include your demo contributions.</p>
        </div>
      </section>
    </>
  );
}
