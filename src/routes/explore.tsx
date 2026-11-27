import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, Check, ChevronRight, Lock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PageIntro, ProgressBar, Reveal } from "@/components/bf/primitives";
import { journeyStats, useDemo } from "@/lib/store";
import { LESSON_XP, WORLDS } from "@/lib/data";
import { isWorldUnlocked } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore the Seven-World Journey — BREATHE FORWARD" },
      { name: "description", content: "Travel through seven clean-air learning worlds, from breath basics to resilient futures." },
      { property: "og:title", content: "Seven-World Journey — BREATHE FORWARD" },
      { property: "og:description", content: "Seven connected worlds of clean-air learning with unlockable progress." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Explore,
});

const PER = WORLDS.map((w) => w.lessons.length);

function Explore() {
  const { state, completeLesson, say } = useDemo();
  const j = journeyStats(state.lessons);
  const [selected, setSelected] = useState(j.current);
  const [lesson, setLesson] = useState<number | null>(null);
  const world = WORLDS[selected]!;
  const done = state.lessons[selected] ?? 0;
  const unlocked = isWorldUnlocked(selected, state.lessons, PER);
  const openLesson = world.lessons[lesson ?? -1];

  return (
    <>
      <PageIntro eyebrow="Explore · Seven-World Journey" title={<>From one breath<br />to a resilient future.</>}
        aside={<div className="rounded-3xl surface-dark-glass p-6"><p className="eyebrow text-cyan">Journey progress</p><p className="mt-2 font-display text-4xl">{Math.round(j.pct)}%</p><ProgressBar value={j.pct} className="mt-4 bg-ocean" /><p className="mt-3 text-sm text-on-dark-muted">{j.worldsDone} worlds complete · {j.done}/{j.total} lessons</p></div>}>
        Each world builds on the last. Learn every lesson to unlock the next stage of the journey.
      </PageIntro>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:py-20">
        {/* Path */}
        <ol className="relative">
          <span aria-hidden className="absolute bottom-8 left-7 top-8 w-0.5 bg-border" />
          <span aria-hidden className="absolute left-7 top-8 w-0.5 bg-progress transition-all duration-1000" style={{ height: `calc(${(j.done / j.total) * 100}% - 4rem)` }} />
          {WORLDS.map((w, i) => {
            const d = state.lessons[i] ?? 0;
            const isDone = d >= w.lessons.length;
            const open = isWorldUnlocked(i, state.lessons, PER);
            return (
              <li key={w.id} className={cn("relative mb-3", i % 2 === 1 && "sm:ml-10")}>
                <button onClick={() => { setSelected(i); if (!open) say(`${w.name} unlocks once you finish ${WORLDS[i - 1]?.name}.`, "thinking"); }}
                  className={cn("group flex w-full items-center gap-4 rounded-2xl border p-3 pr-5 text-left transition-all",
                    selected === i ? "border-electric bg-card shadow-glow" : "border-transparent hover:border-border hover:bg-card")}>
                  <span className={cn("relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-transform group-hover:scale-105",
                    open ? "text-navy" : "bg-muted text-muted-foreground")} style={open ? { background: `color-mix(in oklab, ${w.hue} ${isDone ? 90 : 40}%, var(--ice))` } : undefined}>
                    {open ? (isDone ? <Check className="h-6 w-6" /> : <w.icon className="h-6 w-6" />) : <Lock className="h-5 w-5" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="eyebrow text-muted-foreground">World {i + 1} · {w.skill}</span>
                    <span className="block truncate font-display text-lg font-medium">{w.name}</span>
                    <span className="block text-xs text-muted-foreground">{isDone ? "Complete" : open ? `${d}/${w.lessons.length} lessons` : "Locked"}</span>
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </button>
              </li>
            );
          })}
        </ol>

        {/* Detail */}
        <Reveal key={selected} className="lg:sticky lg:top-24 lg:self-start">
          <article className="overflow-hidden rounded-3xl border bg-card shadow-soft">
            <div className="relative overflow-hidden p-7 md:p-9" style={{ background: `linear-gradient(135deg, color-mix(in oklab, ${world.hue} 30%, var(--ice)), var(--card))` }}>
              <world.icon aria-hidden className="absolute -right-6 -top-6 h-40 w-40 text-navy opacity-[0.07]" />
              <p className="eyebrow text-ocean">World {selected + 1} of 7 · {world.theme}</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{world.name}</h2>
              <p className="mt-3 max-w-md text-muted-foreground">{world.summary}</p>
              <ProgressBar value={(done / world.lessons.length) * 100} className="mt-6 bg-card" />
            </div>
            <ul className="divide-y">
              {world.lessons.map((l, i) => {
                const learned = i < done; const next = i === done && unlocked;
                return (
                  <li key={l.title} className="flex items-center gap-4 px-7 py-5 md:px-9">
                    <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-sm", learned ? "bg-success text-primary-foreground" : next ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                      {learned ? <Check className="h-4 w-4" /> : i + 1}</span>
                    <div className="min-w-0 flex-1"><p className="font-semibold">{l.title}</p><p className="text-xs text-muted-foreground">{learned ? "Learned" : next ? `+${LESSON_XP} XP` : "Complete earlier lessons first"}</p></div>
                    {(learned || next) && <Button size="sm" variant={next ? "default" : "outline"} onClick={() => setLesson(i)}><BookOpen /> {learned ? "Review" : "Start"}</Button>}
                  </li>
                );
              })}
            </ul>
            {!unlocked && <p className="flex items-center gap-2 border-t bg-muted px-7 py-4 text-sm text-muted-foreground md:px-9"><Lock className="h-4 w-4" /> Finish {WORLDS[selected - 1]?.name} to unlock this world.</p>}
          </article>
        </Reveal>
      </section>

      <Dialog open={!!openLesson} onOpenChange={(o) => !o && setLesson(null)}>
        <DialogContent className="max-w-lg">
          {openLesson && lesson !== null && (<>
            <DialogHeader>
              <p className="eyebrow text-primary">{world.name} · Lesson {lesson + 1}</p>
              <DialogTitle className="font-display text-2xl">{openLesson.title}</DialogTitle>
              <DialogDescription className="pt-2 text-base leading-relaxed text-foreground">{openLesson.body}</DialogDescription>
            </DialogHeader>
            <div className="rounded-xl bg-ice p-4 text-sm text-ocean"><Sparkles className="mb-1 h-4 w-4" /><strong>Key takeaway:</strong> {openLesson.takeaway}</div>
            <DialogFooter>
              {lesson === done ? <Button onClick={() => { completeLesson(selected); setLesson(null); }}><Check /> Mark as learned · +{LESSON_XP} XP</Button>
                : <Button variant="outline" onClick={() => setLesson(null)}>Close</Button>}
            </DialogFooter>
          </>)}
        </DialogContent>
      </Dialog>
    </>
  );
}
