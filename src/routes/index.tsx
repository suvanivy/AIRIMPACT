import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Compass, Gift, Lock, Radar, Target, Trophy, Users } from "lucide-react";
import landscape from "@/assets/breathe-landscape.webp.asset.json";
import { Button } from "@/components/ui/button";
import { CountUp, Particles, ProgressBar, Reveal } from "@/components/bf/primitives";
import { BuddyFace } from "@/components/bf/buddy";
import { challengeProgress, journeyStats, useDemo } from "@/lib/store";
import { CHALLENGES, MISSIONS, WORLDS } from "@/lib/data";
import { levelFromXp, levelTitle } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BREATHE FORWARD — Breathe Better. Live Better. Move Forward." },
      { name: "description", content: "Learn about clean air, complete real-world missions and grow a cleaner community with ASPIRE's BREATHE FORWARD." },
      { property: "og:title", content: "BREATHE FORWARD by ASPIRE" },
      { property: "og:description", content: "A clean-air learning journey, real-world missions and community challenges." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const { state, buddy, chestsAvailable, startMission, completeMission } = useDemo();
  const lv = levelFromXp(state.xp);
  const j = journeyStats(state.lessons);
  const featured = MISSIONS.find((m) => m.cadence === "daily" && state.missions[m.id] !== "done") ?? MISSIONS[0]!;
  const fStatus = state.missions[featured.id] ?? "idle";
  const doneCount = Object.values(state.missions).filter((s) => s === "done").length;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-on-dark">
        <img src={landscape.url} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--navy)_0%,color-mix(in_oklab,var(--navy)_80%,transparent)_45%,transparent_100%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-[linear-gradient(transparent,var(--navy))]" />
        <Particles />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-14 md:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:pb-24 lg:pt-24">
          <div>
            <p className="eyebrow text-cyan">Welcome back, {state.name.split(" ")[0]}</p>
            <h1 className="mt-5 text-[2.6rem] font-semibold leading-[0.98] sm:text-6xl lg:text-7xl">
              Breathe Better.<br />Live Better.<br /><span className="text-sky">Move Forward.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-on-dark-muted">Learn how air works, take real action in your neighbourhood, and grow a cleaner community with every step.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl"><Link to="/explore">Continue {WORLDS[j.current]?.name} <ArrowRight /></Link></Button>
              <Button asChild variant="glass" size="xl"><Link to="/missions">See today's missions</Link></Button>
            </div>
          </div>
          <div className="rounded-3xl surface-dark-glass p-6">
            <div className="flex items-center gap-4">
              <BuddyFace mood={buddy.mood} size={88} />
              <div><p className="eyebrow text-cyan">Breathe Buddy</p><p className="mt-1 text-sm leading-relaxed">{buddy.text}</p></div>
            </div>
            <div className="mt-6 grid grid-cols-[auto_1fr] items-end gap-4">
              <div><p className="font-display text-5xl font-semibold leading-none">{lv.level}</p><p className="eyebrow mt-1 text-on-dark-muted">Level</p></div>
              <div>
                <div className="flex justify-between text-xs text-on-dark-muted"><span>{levelTitle(lv.level)}</span><span>{lv.into}/{lv.needed} XP</span></div>
                <ProgressBar value={lv.pct} className="mt-2 bg-ocean" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey strip */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow text-primary">Seven-World Journey</p><h2 className="mt-3 text-3xl font-semibold md:text-4xl">{j.worldsDone} of 7 worlds complete</h2></div>
          <Link to="/explore" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">Open the journey <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
        <Reveal delay={100} className="mt-8">
          <ol className="grid grid-cols-7 items-center">
            {WORLDS.map((w, i) => {
              const done = (state.lessons[i] ?? 0) >= w.lessons.length;
              const current = i === j.current && !done;
              return (
                <li key={w.id} className="relative flex flex-col items-center">
                  {i > 0 && <span className={cn("absolute right-1/2 top-5 h-0.5 w-full -translate-y-1/2", done || current ? "bg-electric" : "bg-border")} />}
                  <Link to="/explore" aria-label={w.name} className={cn("relative grid h-10 w-10 place-items-center rounded-full border-2 transition-transform hover:scale-110 sm:h-12 sm:w-12",
                    done ? "border-electric bg-electric text-primary-foreground" : current ? "border-electric bg-card text-primary shadow-glow" : "border-border bg-muted text-muted-foreground")}>
                    {done ? <Check className="h-5 w-5" /> : current ? <w.icon className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                  </Link>
                  <span className="mt-3 hidden text-center text-xs font-medium md:block">{w.name}</span>
                </li>
              );
            })}
          </ol>
          <ProgressBar value={j.pct} className="mt-8" />
          <p className="mt-2 text-sm text-muted-foreground">{j.done} of {j.total} lessons learned</p>
        </Reveal>
      </section>

      {/* Bento */}
      <section className="bg-ice/60">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-16 md:grid-cols-6 md:px-8 md:py-24">
          <Reveal className="md:col-span-4">
            <article className="relative h-full overflow-hidden rounded-3xl bg-hero p-7 text-on-dark md:p-9">
              <div className="absolute inset-0 grid-lines opacity-50" />
              <div className="relative">
                <p className="eyebrow flex items-center gap-2 text-cyan"><Target className="h-4 w-4" /> Featured daily mission</p>
                <h3 className="mt-4 text-2xl font-semibold md:text-3xl">{featured.title}</h3>
                <p className="mt-3 max-w-lg text-on-dark-muted">{featured.description}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {fStatus === "idle" && <Button variant="hero" size="lg" onClick={() => startMission(featured.id)}>Start mission</Button>}
                  {fStatus === "active" && <Button variant="reward" size="lg" onClick={() => completeMission(featured.id)}><Check /> I did it</Button>}
                  <span className="rounded-full bg-reward/20 px-3 py-1.5 font-mono text-sm text-reward">+{featured.xp} XP</span>
                  {fStatus === "active" && <span className="text-sm text-on-dark-muted">In progress</span>}
                </div>
              </div>
            </article>
          </Reveal>
          <Reveal delay={100} className="md:col-span-2">
            <Link to="/rewards" className="group flex h-full flex-col justify-between rounded-3xl border bg-card p-7 shadow-soft transition-transform hover:-translate-y-1">
              <div className="flex items-center justify-between"><p className="eyebrow text-primary">Reward Chest</p><Gift className="h-5 w-5 text-reward" /></div>
              <div className="my-6"><p className="font-display text-5xl font-semibold">{chestsAvailable}</p><p className="text-sm text-muted-foreground">{chestsAvailable === 1 ? "chest ready to open" : "chests ready to open"}</p></div>
              <p className="text-sm text-muted-foreground">Next chest at Level {lv.level + 1} · {lv.needed - lv.into} XP to go <ArrowRight className="inline h-4 w-4 transition-transform group-hover:translate-x-1" /></p>
            </Link>
          </Reveal>
          <Reveal delay={150} className="md:col-span-3">
            <article className="h-full rounded-3xl border bg-card p-7">
              <p className="eyebrow flex items-center gap-2 text-primary"><Users className="h-4 w-4" /> Community challenges</p>
              <div className="mt-6 space-y-6">
                {CHALLENGES.map((c) => { const pr = challengeProgress(c.id, state.contributions); return (
                  <div key={c.id}>
                    <div className="flex justify-between gap-3 text-sm"><span className="font-semibold">{c.title}</span><span className="font-mono text-muted-foreground">{Math.round(pr.pct)}%</span></div>
                    <ProgressBar value={pr.pct} tone="success" className="mt-2" />
                    <p className="mt-1.5 text-xs text-muted-foreground"><CountUp value={pr.value} /> / {c.goal.toLocaleString("en-US")} {c.unit} · you added {state.contributions[c.id] ?? 0}</p>
                  </div>); })}
              </div>
            </article>
          </Reveal>
          <Reveal delay={200} className="md:col-span-3">
            <div className="grid h-full grid-cols-2 gap-5">
              {[{ to: "/explore" as const, icon: Compass, label: "Explore worlds", meta: `${j.done}/${j.total} lessons` },
                { to: "/missions" as const, icon: Target, label: "Missions", meta: `${doneCount} completed` },
                { to: "/leaderboard" as const, icon: Trophy, label: "Leaderboard", meta: "Sample rankings" },
                { to: "/air-watch" as const, icon: Radar, label: "Air Watch", meta: "Demo dashboard" }].map((q) => (
                <Link key={q.to} to={q.to} className="group flex flex-col justify-between rounded-2xl border bg-card p-5 transition-all hover:-translate-y-1 hover:border-electric hover:shadow-glow">
                  <q.icon className="h-6 w-6 text-primary" />
                  <div className="mt-6"><p className="font-semibold">{q.label}</p><p className="text-xs text-muted-foreground">{q.meta}</p></div>
                </Link>))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
