import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, Crown, Medal, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CountUp, DemoLabel, PageIntro, Reveal, UserAvatar } from "@/components/bf/primitives";
import { LEADERS } from "@/lib/data";
import { rankings } from "@/lib/demo-utils";
import { pageHead } from "@/lib/page-head";
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/leaderboard")({
  head: () => pageHead("Sample Leaderboard", "See how your clean-air XP compares with sample BREATHE FORWARD learners, schools and weekly progress."),
  component: Leaderboard,
});

const SCHOOLS = [...new Set(LEADERS.map((l) => l.school))];

function Leaderboard() {
  const { state, say } = useDemo();
  const [period, setPeriod] = useState<"all" | "week">("all");
  const [school, setSchool] = useState("all");
  const [picked, setPicked] = useState("you");
  const rows = useMemo(() => rankings(state, period, school), [state, period, school]);
  const me = rows.find((r) => r.self)!;
  const ahead = rows[me.rank - 2];
  const selected = rows.find((r) => r.id === picked) ?? me;
  const podium = [rows[1], rows[0], rows[2]].filter(Boolean);
  const community = rows.reduce((sum, r) => sum + r.missions, 0);

  return <>
    <PageIntro eyebrow="Leaderboard · Sample rankings" title={<>Progress is better<br />together.</>}
      aside={<div className="rounded-3xl surface-dark-glass p-6"><DemoLabel>Sample data</DemoLabel><p className="mt-5 text-sm text-on-dark-muted">Your position</p><p className="font-display text-6xl">#{me.rank}</p><p className="mt-2 text-sm text-on-dark-muted">{ahead ? `${(ahead.score - me.score + 1).toLocaleString("en-US")} XP to pass ${ahead.name}` : "You are leading this view."}</p></div>}>
      Other learners shown here are fictional demonstration profiles. Your entry uses the XP saved in this browser.
    </PageIntro>

    <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div role="tablist" aria-label="Ranking period" className="inline-flex w-fit rounded-full border bg-card p-1">
          {(["all", "week"] as const).map((p) => <button key={p} role="tab" aria-selected={period === p} onClick={() => { if (p === period) return; setPeriod(p); window.__lovableEvents?.track?.("project.leaderboard_filter_used", { filter_type: "period", filter_value: p }); }} className={cn("rounded-full px-5 py-2.5 text-sm font-medium transition-colors", period === p ? "bg-navy text-on-dark" : "text-muted-foreground hover:text-foreground")}>{p === "all" ? "All-time XP" : "This week"}</button>)}
        </div>
        <Select value={school} onValueChange={(value) => { if (value === school) return; setSchool(value); window.__lovableEvents?.track?.("project.leaderboard_filter_used", { filter_type: "school", filter_value: value }); }}>
          <SelectTrigger className="h-11 w-full bg-card md:w-64" aria-label="Filter by sample school"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">All sample schools</SelectItem>{SCHOOLS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
        </Select>
      </div>

      <div className="mt-12 grid items-end gap-4 sm:grid-cols-3">
        {podium.map((r) => r && <Reveal key={r.id} delay={r.rank * 70}>
          <button onClick={() => { setPicked(r.id); say(`${r.name} has completed ${r.missions} missions. Every action counts!`, "happy"); }}
            className={cn("w-full rounded-t-3xl border border-b-0 p-6 text-center transition-transform hover:-translate-y-1", r.rank === 1 ? "bg-hero pb-14 text-on-dark sm:order-2" : r.rank === 2 ? "bg-ice pb-10 sm:order-1" : "bg-card pb-8 sm:order-3", r.self && "ring-2 ring-cyan")}>
            <span className={cn("mx-auto grid h-10 w-10 place-items-center rounded-full", r.rank === 1 ? "bg-reward text-navy" : "bg-secondary text-primary")}>{r.rank === 1 ? <Crown className="h-5 w-5" /> : <Medal className="h-5 w-5" />}</span>
            <UserAvatar name={r.name} color={r.avatar} size={r.rank === 1 ? 78 : 64} className="mt-4" />
            <p className="mt-3 font-display text-lg">{r.self ? `${r.name} (you)` : r.name}</p><p className={cn("text-xs", r.rank === 1 ? "text-on-dark-muted" : "text-muted-foreground")}>{r.school}</p>
            <p className="mt-4 font-display text-3xl"><CountUp value={r.score} /></p><p className="eyebrow">XP · Rank {r.rank}</p>
          </button></Reveal>)}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="overflow-hidden rounded-3xl border bg-card">
          {rows.map((r) => <button key={r.id} onClick={() => setPicked(r.id)} className={cn("grid w-full grid-cols-[3rem_1fr_auto] items-center gap-3 border-b px-4 py-3.5 text-left transition-colors last:border-0 hover:bg-muted sm:grid-cols-[4rem_1fr_7rem_6rem] sm:px-6", r.self && "bg-ice", picked === r.id && "shadow-[inset_4px_0_0_var(--electric)]")}>
            <span className="font-mono text-sm text-muted-foreground">#{r.rank}</span>
            <span className="flex min-w-0 items-center gap-3"><UserAvatar name={r.name} color={r.avatar} size={36} /><span className="min-w-0"><span className="block truncate font-medium">{r.self ? `${r.name} (you)` : r.name}</span><span className="block truncate text-xs text-muted-foreground">{r.school}</span></span></span>
            <span className="hidden text-sm text-muted-foreground sm:block">{r.missions} missions</span>
            <span className="text-right font-mono text-sm font-semibold">{r.score.toLocaleString("en-US")}</span>
          </button>)}
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border bg-card p-6"><p className="eyebrow text-primary">Selected learner</p><div className="mt-5 flex items-center gap-4"><UserAvatar name={selected.name} color={selected.avatar} size={56} /><div><p className="font-display text-xl">{selected.name}</p><p className="text-sm text-muted-foreground">Rank #{selected.rank}</p></div></div>
            <dl className="mt-6 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-muted p-4"><dt className="text-xs text-muted-foreground">All-time</dt><dd className="font-display text-xl">{selected.xp.toLocaleString("en-US")}</dd></div><div className="rounded-2xl bg-muted p-4"><dt className="text-xs text-muted-foreground">This week</dt><dd className="font-display text-xl">{selected.weekly.toLocaleString("en-US")}</dd></div></dl></div>
          <div className="rounded-3xl bg-navy p-6 text-on-dark"><Users className="h-6 w-6 text-cyan" /><p className="mt-4 font-display text-4xl"><CountUp value={community} /></p><p className="text-sm text-on-dark-muted">missions in this sample view</p><Button asChild variant="hero" className="mt-5"><Link to="/missions"><Target /> Earn more XP <ArrowRight /></Link></Button></div>
        </aside>
      </div>
    </section>
  </>;
}
