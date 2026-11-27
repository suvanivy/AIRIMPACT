import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { MessageCircle, X } from "lucide-react";
import buddyImg from "@/assets/breathe-buddy.webp.asset.json";
import { useDemo, type BuddyMood } from "@/lib/store";
import { cn } from "@/lib/utils";

const PAGE_TIPS: Record<string, string> = {
  "/": "Your next best step is today's featured mission. Small actions, real air.",
  "/explore": "Each world unlocks the next. Finish all three lessons to move forward!",
  "/missions": "Pick one mission you can actually do today. Honest progress beats points.",
  "/leaderboard": "Rankings are sample data — your real win is cleaner air around you.",
  "/rewards": "Every new level gives you a Reward Chest. Claim badges once you have enough XP.",
  "/air-watch": "These readings are demo values. Always check an official source before going out.",
  "/profile": "This is your clean-air story so far. You can also upload your logo here.",
};

export function BuddyFace({ mood, size = 120, className }: { mood: BuddyMood; size?: number; className?: string }) {
  return (
    <div className={cn("relative", className)} style={{ width: size, height: size }}>
      <div className={cn("absolute inset-[12%] rounded-full blur-2xl transition-colors", mood === "celebrate" ? "bg-reward/50" : mood === "thinking" ? "bg-electric/40" : "bg-cyan/40")} />
      <img src={buddyImg.url} alt="Breathe Buddy" width={size} height={size}
        className={cn("relative h-full w-full rounded-full object-cover animate-float [mask-image:radial-gradient(circle,black_62%,transparent_71%)]", mood === "celebrate" && "animate-pop")} />
    </div>
  );
}

export function FloatingBuddy() {
  const { buddy, state, say } = useDemo();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!state.buddyTips) return;
    const tip = PAGE_TIPS[path];
    if (tip) say(tip, "calm");
  }, [path, state.buddyTips, say]);

  useEffect(() => {
    if (buddy.nonce === 0 || !state.buddyTips) return;
    setOpen(true);
    const t = setTimeout(() => setOpen(false), buddy.mood === "celebrate" ? 6500 : 5000);
    return () => clearTimeout(t);
  }, [buddy.nonce, buddy.mood, state.buddyTips]);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-end gap-2 sm:bottom-6 sm:right-6">
      {open && (
        <div role="status" className="relative mb-3 max-w-[min(78vw,300px)] animate-pop rounded-2xl rounded-br-sm border bg-card p-4 pr-8 text-sm text-card-foreground shadow-soft">
          <p className="eyebrow mb-1 text-primary">Breathe Buddy</p>
          {buddy.text}
          <button onClick={() => setOpen(false)} aria-label="Close message" className="absolute right-2 top-2 rounded-full p-1 text-muted-foreground hover:bg-muted"><X className="h-3.5 w-3.5" /></button>
        </div>
      )}
      <button onClick={() => setOpen((o) => !o)} aria-label={open ? "Hide Breathe Buddy" : "Talk to Breathe Buddy"}
        className="group relative grid h-16 w-16 place-items-center rounded-full bg-ice shadow-glow transition-transform hover:scale-105 active:scale-95">
        <BuddyFace mood={buddy.mood} size={60} />
        {!open && <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-foreground"><MessageCircle className="h-3 w-3" /></span>}
      </button>
    </div>
  );
}
