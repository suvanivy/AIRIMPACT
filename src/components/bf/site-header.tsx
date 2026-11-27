import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Sparkles } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BrandMark } from "./brand";
import { useDemo } from "@/lib/store";
import { levelFromXp } from "@/lib/progress";
import { UserAvatar } from "./primitives";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/missions", label: "Missions" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/rewards", label: "Rewards" },
  { to: "/air-watch", label: "Air Watch" },
  { to: "/profile", label: "Profile" },
] as const;

export function SiteHeader() {
  const { state } = useDemo();
  const lv = levelFromXp(state.xp);
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-sky/15 bg-navy/90 text-on-dark backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link to="/" aria-label="BREATHE FORWARD home" className="shrink-0"><BrandMark dark /></Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-3.5 py-2 text-sm text-on-dark-muted transition-colors hover:bg-ocean hover:text-on-dark data-[status=active]:bg-ocean data-[status=active]:text-on-dark data-[status=active]:shadow-[inset_0_-2px_0_var(--cyan)]">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/profile" className="hidden items-center gap-2.5 rounded-full border border-sky/20 py-1 pl-1 pr-3.5 transition-colors hover:bg-ocean sm:flex">
            <UserAvatar name={state.name} color={state.avatar} size={30} className="ring-0" />
            <span className="text-xs"><span className="block font-semibold">Level {lv.level}</span><span className="text-on-dark-muted">{state.xp.toLocaleString("en-US")} XP</span></span>
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="grid h-10 w-10 place-items-center rounded-full border border-sky/20 transition-colors hover:bg-ocean lg:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm border-sky/15 bg-navy text-on-dark">
              <SheetHeader><SheetTitle className="text-on-dark"><BrandMark dark /></SheetTitle></SheetHeader>
              <nav className="mt-6 grid gap-1 px-4" aria-label="Mobile">
                {NAV.map((n, i) => (
                  <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }}
                    className="flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-lg transition-colors hover:bg-ocean data-[status=active]:bg-ocean data-[status=active]:text-cyan">
                    {n.label}<span className="font-mono text-xs text-on-dark-muted">0{i + 1}</span>
                  </Link>
                ))}
              </nav>
              <div className="mx-4 mt-6 rounded-2xl surface-dark-glass p-4">
                <p className="flex items-center gap-2 text-sm"><Sparkles className="h-4 w-4 text-reward" /> Level {lv.level} · {state.xp} XP</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-ocean"><div className="h-full bg-progress" style={{ width: `${lv.pct}%` }} /></div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy text-on-dark">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <BrandMark dark />
          <p className="mt-5 max-w-sm font-display text-xl leading-snug">Breathe Better. Live Better. Move Forward.</p>
          <p className="mt-3 max-w-sm text-sm text-on-dark-muted">The flagship platform of ASPIRE — Association of Students for Pure Air, Innovation, and Resilient Environments.</p>
        </div>
        <nav className="grid grid-cols-2 content-start gap-2 text-sm" aria-label="Footer">
          {NAV.map((n) => <Link key={n.to} to={n.to} className="text-on-dark-muted transition-colors hover:text-cyan">{n.label}</Link>)}
        </nav>
        <p className="text-xs leading-relaxed text-on-dark-muted">This is a demonstration experience. Leaderboard and Air Watch values are sample data, live air-quality data is not connected, and merchandise rewards are illustrative only — no sponsor partnerships are implied.</p>
      </div>
    </footer>
  );
}
