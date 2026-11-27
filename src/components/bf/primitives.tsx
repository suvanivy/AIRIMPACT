import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AVATAR_COLORS } from "@/lib/data";

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setVisible(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={cn("reveal", visible && "is-visible", className)}>{children}</div>;
}

export function CountUp({ value, className }: { value: number; className?: string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 700);
      const eased = 1 - Math.pow(1 - k, 3);
      setShown(Math.round(a + (value - a) * eased));
      if (k < 1) raf = requestAnimationFrame(tick); else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className={cn("tabular-nums", className)}>{shown.toLocaleString("en-US")}</span>;
}

export function ProgressBar({ value, className, tone = "progress" }: { value: number; className?: string; tone?: "progress" | "reward" | "success" }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(value), 60); return () => clearTimeout(t); }, [value]);
  return (
    <div className={cn("h-2.5 w-full overflow-hidden rounded-full bg-muted", className)} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className={cn("h-full rounded-full transition-[width] duration-1000 ease-out",
        tone === "progress" && "bg-progress", tone === "reward" && "bg-reward-gradient", tone === "success" && "bg-success")} style={{ width: `${Math.max(0, Math.min(100, w))}%` }} />
    </div>
  );
}

export function UserAvatar({ name, color, size = 40, className }: { name: string; color: number; size?: number; className?: string }) {
  const initials = name.split(" ").map((x) => x[0]).join("").slice(0, 2).toUpperCase() || "BF";
  return (
    <span className={cn("inline-grid shrink-0 place-items-center rounded-full font-display font-semibold text-navy ring-2 ring-card", className)}
      style={{ width: size, height: size, fontSize: size * 0.34, background: `color-mix(in oklab, ${AVATAR_COLORS[color % AVATAR_COLORS.length]} 70%, var(--ice))` }}>
      {initials}
    </span>
  );
}

export function Particles({ count = 18 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="absolute rounded-full bg-sky/70 animate-drift"
          style={{ left: `${(i * 53) % 100}%`, top: `${40 + ((i * 37) % 60)}%`, width: 2 + (i % 3) * 2, height: 2 + (i % 3) * 2,
            animationDuration: `${7 + (i % 6)}s`, animationDelay: `${(i * 0.7) % 8}s` }} />
      ))}
    </div>
  );
}

export function PageIntro({ eyebrow, title, children, aside }: { eyebrow: string; title: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-hero text-on-dark">
      <div className="absolute inset-0 grid-lines opacity-60" />
      <Particles count={10} />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-5 pb-14 pt-12 md:grid-cols-[1.3fr_1fr] md:items-end md:px-8 md:pb-20 md:pt-16">
        <div>
          <p className="eyebrow text-cyan">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.02] sm:text-5xl lg:text-6xl">{title}</h1>
          {children && <div className="mt-5 max-w-xl text-base text-on-dark-muted md:text-lg">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}

export function DemoLabel({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-reward/50 bg-reward/15 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-reward">
    <span className="h-1.5 w-1.5 rounded-full bg-reward" />{children}</span>;
}
