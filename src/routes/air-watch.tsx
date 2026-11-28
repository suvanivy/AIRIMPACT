import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BookOpen, HeartPulse, Info, MapPin, ShieldCheck, Wind } from "lucide-react";
import { DemoLabel, PageIntro, ProgressBar, Reveal } from "@/components/bf/primitives";
import { STATIONS } from "@/lib/data";
import { healthAdvice } from "@/lib/demo-utils";
import { pageHead } from "@/lib/page-head";
import { aqiBand } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/air-watch")({
  head: () => pageHead("Air Watch Sample Dashboard", "Learn to read AQI, pollutant levels and health guidance with clearly labeled sample air-quality data."),
  component: AirWatch,
});

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const BANDS = [["0–50", "Good", "good"], ["51–100", "Moderate", "moderate"], ["101–150", "Sensitive groups", "sensitive"], ["151–200", "Unhealthy", "unhealthy"], ["201+", "Very unhealthy", "hazard"]] as const;

function AirWatch() {
  const [id, setId] = useState(STATIONS[0]!.id);
  const [range, setRange] = useState<"24h" | "7d">("24h");
  const s = STATIONS.find((x) => x.id === id) ?? STATIONS[0]!;
  const band = aqiBand(s.aqi);
  const chart = range === "24h" ? s.hourly.map((aqi, i) => ({ label: `${i}:00`, aqi })) : s.weekly.map((aqi, i) => ({ label: DAYS[i], aqi }));

  return <>
    <PageIntro eyebrow="Air Watch · Learning dashboard" title={<>Read the air<br />before you breathe it.</>}
      aside={<div className="rounded-3xl surface-dark-glass p-6"><DemoLabel>Sample data · not live</DemoLabel><p className="mt-5 text-sm text-on-dark-muted">Live air-quality data is not connected. Values are fictional examples for learning how AQI dashboards work.</p></div>}>
      Compare three fictional areas, explore pollutants, and practise turning AQI categories into safer everyday decisions.
    </PageIntro>

    <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <div className="grid gap-3 md:grid-cols-3">{STATIONS.map((x) => { const b = aqiBand(x.aqi); return <button key={x.id} onClick={() => setId(x.id)} className={cn("rounded-2xl border p-5 text-left transition-all hover:-translate-y-0.5", id === x.id ? "border-electric bg-card shadow-glow" : "bg-card")}><span className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4" />{x.name}</span><span className={cn("mt-3 block font-display text-4xl", `aqi-${b.tone}`)}>{x.aqi}</span><span className="text-sm">{b.label}</span></button>; })}</div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[360px_1fr]">
        <Reveal><article className="h-full rounded-3xl bg-navy p-7 text-on-dark"><p className="eyebrow text-cyan">Sample AQI · {s.name}</p>
          <div className="relative mx-auto mt-7 grid h-52 w-52 place-items-center rounded-full" style={{ background: `conic-gradient(var(--aqi-${band.tone}) ${Math.min(100, s.aqi / 3)}%, var(--ocean) 0)` }}><div className="grid h-40 w-40 place-items-center rounded-full bg-navy text-center"><div><p className="font-display text-6xl">{s.aqi}</p><p className="text-sm text-on-dark-muted">{band.label}</p></div></div></div>
          <p className="mt-7 text-sm text-on-dark-muted">Dominant pollutant: <strong className="text-on-dark">{s.dominant}</strong></p><p className="mt-4 rounded-2xl bg-ocean p-4 text-sm leading-relaxed"><HeartPulse className="mb-2 h-5 w-5 text-cyan" />{healthAdvice(s.aqi)}</p>
        </article></Reveal>
        <Reveal delay={80}><article className="rounded-3xl border bg-card p-5 md:p-7"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="eyebrow text-primary">AQI trend</p><h2 className="mt-2 text-2xl font-semibold">{range === "24h" ? "Last 24 hours" : "Last 7 days"} · sample</h2></div><div className="inline-flex rounded-full bg-muted p-1">{(["24h", "7d"] as const).map((r) => <button key={r} onClick={() => setRange(r)} aria-pressed={range === r} className={cn("rounded-full px-4 py-2 text-sm", range === r && "bg-card shadow")}>{r}</button>)}</div></div>
          <div className="mt-6 h-72"><ResponsiveContainer width="100%" height="100%">{range === "24h" ? <AreaChart data={chart}><defs><linearGradient id="aqiFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--electric)" stopOpacity={0.45} /><stop offset="100%" stopColor="var(--electric)" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="label" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} interval={3} /><YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} width={34} /><Tooltip /><Area type="monotone" dataKey="aqi" stroke="var(--electric)" strokeWidth={3} fill="url(#aqiFill)" /></AreaChart> : <BarChart data={chart}><CartesianGrid stroke="var(--border)" vertical={false} /><XAxis dataKey="label" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} /><YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} width={34} /><Tooltip /><Bar dataKey="aqi" fill="var(--cyan)" radius={[8, 8, 0, 0]} /></BarChart>}</ResponsiveContainer></div>
        </article></Reveal>
      </div>

      <div className="mt-10"><p className="eyebrow text-primary">Pollutant snapshot · sample</p><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{s.pollutants.map((p) => { const ratio = (p.value / p.limit) * 100; return <article key={p.key} className="rounded-2xl border bg-card p-5"><div className="flex items-start justify-between gap-4"><div><p className="font-display text-xl">{p.key}</p><p className="text-sm text-muted-foreground">{p.name}</p></div><p className="text-right font-mono"><strong>{p.value}</strong> <span className="text-xs text-muted-foreground">{p.unit}</span></p></div><ProgressBar value={Math.min(100, ratio)} tone={ratio > 100 ? "reward" : "success"} className="mt-4" /><p className="mt-2 text-xs text-muted-foreground">{Math.round(ratio)}% of the guideline reference used in this lesson</p><p className="mt-3 text-sm">{p.about}</p></article>; })}</div></div>
    </section>

    <section className="bg-ice/60"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:px-8 lg:grid-cols-[1fr_1.2fr]">
      <div><p className="eyebrow text-primary">How to read AQI</p><h2 className="mt-3 text-3xl font-semibold">Colour bands turn numbers into action.</h2><div className="mt-6 overflow-hidden rounded-2xl border bg-card">{BANDS.map(([r, l, t]) => <div key={t} className="flex items-center gap-4 border-b px-5 py-3 last:border-0"><span className="h-3 w-3 rounded-full" style={{ background: `var(--aqi-${t})` }} /><span className="w-20 font-mono text-sm">{r}</span><span className="text-sm">{l}</span></div>)}</div></div>
      <div className="grid gap-4 sm:grid-cols-2">{[{ i: Wind, t: "Weather matters", b: "Still air and temperature inversions can trap pollution close to the ground." }, { i: ShieldCheck, t: "Use official sources", b: "For real decisions, check a trusted local air-quality authority with a timestamp and location." }, { i: HeartPulse, t: "Protect sensitive groups", b: "Children, older adults and people with heart or lung conditions may need earlier precautions." }, { i: BookOpen, t: "Context over panic", b: "One reading is useful, but trends, exposure time and health guidance tell the fuller story." }].map((x) => <article key={x.t} className="rounded-2xl bg-card p-6"><x.i className="h-6 w-6 text-primary" /><h3 className="mt-4 font-display text-lg">{x.t}</h3><p className="mt-2 text-sm text-muted-foreground">{x.b}</p></article>)}</div>
      <p className="flex gap-2 text-xs text-muted-foreground lg:col-span-2"><Info className="h-4 w-4 shrink-0" />Sample values are for education only and must not be used for health, travel or safety decisions.</p>
    </div></section>
  </>;
}