import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { CHALLENGES, CHEST_LOOT, LESSON_XP, MISSIONS, REWARDS, WORLDS } from "./data";
import { levelFromXp } from "./progress";

export type MissionStatus = "idle" | "active" | "done";
export type HistoryItem = { id: string; kind: "lesson" | "mission" | "reward" | "chest" | "challenge"; label: string; xp: number; at: number };
export type BuddyMood = "happy" | "thinking" | "celebrate" | "calm";

export type DemoState = {
  name: string;
  avatar: number;
  xp: number;
  lessons: number[];
  missions: Record<string, MissionStatus>;
  history: HistoryItem[];
  claimed: string[];
  chestsOpened: number;
  contributions: Record<string, number>;
  logo: string | null;
  buddyTips: boolean;
};

const now = Date.now();
const day = 86_400_000;
export const SEED: DemoState = {
  name: "Su Vans",
  avatar: 0,
  xp: 420,
  lessons: [3, 1, 0, 0, 0, 0, 0],
  missions: { "check-aqi": "done", "no-burn": "done", transit: "active" },
  history: [
    { id: "h3", kind: "mission", label: "Chose not to burn waste", xp: 50, at: now - day * 0.6 },
    { id: "h2", kind: "mission", label: "Checked the AQI before going out", xp: 25, at: now - day * 1.2 },
    { id: "h1", kind: "reward", label: "Claimed First Breath Badge", xp: 0, at: now - day * 2 },
    { id: "h0", kind: "lesson", label: "Completed world: Breath Basics", xp: 120, at: now - day * 3 },
  ],
  claimed: ["first-breath"],
  chestsOpened: 0,
  contributions: { "no-burn": 1 },
  logo: null,
  buddyTips: true,
};

const KEY = "breathe-forward-demo-v1";

type Ctx = {
  state: DemoState;
  buddy: { text: string; mood: BuddyMood; nonce: number };
  chestsAvailable: number;
  completeLesson: (world: number) => void;
  startMission: (id: string) => void;
  completeMission: (id: string) => void;
  claimReward: (id: string) => void;
  openChest: () => { label: string; xp: number } | null;
  setProfile: (patch: Partial<Pick<DemoState, "name" | "avatar" | "buddyTips">>) => void;
  setLogo: (logo: string | null) => void;
  say: (text: string, mood?: BuddyMood) => void;
  reset: () => void;
};

const DemoContext = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(SEED);
  const [buddy, setBuddy] = useState({ text: "Welcome back! Ready to breathe a little better today?", mood: "happy" as BuddyMood, nonce: 0 });
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...SEED, ...(JSON.parse(raw) as Partial<DemoState>) });
    } catch { /* ignore broken demo data */ }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {
      toast.error("Your browser storage is full, so the latest change could not be saved.");
    }
  }, [state]);

  const say = useCallback((text: string, mood: BuddyMood = "happy") => {
    setBuddy((b) => ({ text, mood, nonce: b.nonce + 1 }));
  }, []);

  const award = useCallback((s: DemoState, xp: number, item: Omit<HistoryItem, "id" | "at">): DemoState => {
    const before = levelFromXp(s.xp).level;
    const nextXp = s.xp + xp;
    const after = levelFromXp(nextXp).level;
    if (after > before) {
      setTimeout(() => {
        toast.success(`Level ${after} reached!`, { description: "A new Reward Chest is ready to open." });
        setBuddy((b) => ({ text: `Level ${after}! Your clean-air habits are really adding up.`, mood: "celebrate", nonce: b.nonce + 1 }));
      }, 0);
    }
    return { ...s, xp: nextXp, history: [{ ...item, id: crypto.randomUUID(), at: Date.now() }, ...s.history].slice(0, 60) };
  }, []);

  const completeLesson = useCallback((w: number) => {
    const world = WORLDS[w];
    if (!world) return;
    const done = state.lessons[w] ?? 0;
    if (done >= world.lessons.length) return;
    const finished = done + 1 === world.lessons.length;
    setState((s) => {
      const currentDone = s.lessons[w] ?? 0;
      if (currentDone >= world.lessons.length) return s;
      const lessons = [...s.lessons];
      lessons[w] = currentDone + 1;
      const currentFinished = currentDone + 1 === world.lessons.length;
      const next = award({ ...s, lessons }, LESSON_XP, { kind: "lesson", label: currentFinished ? `Completed world: ${world.name}` : `Lesson learned: ${world.lessons[currentDone]?.title ?? ""}`, xp: LESSON_XP });
      setTimeout(() => {
        if (currentFinished && WORLDS[w + 1]) {
          toast.success(`${WORLDS[w + 1]?.name} unlocked`, { description: "The next world on your journey is open." });
          say(`You finished ${world.name}! ${WORLDS[w + 1]?.name} is now unlocked.`, "celebrate");
        } else say(`+${LESSON_XP} XP. "${world.lessons[currentDone]?.takeaway}"`, "happy");
      }, 0);
      return next;
    });
    window.__lovableEvents?.track?.("project.lesson_completed", { world_id: world.id, lesson_number: done + 1, world_completed: finished });
  }, [award, say, state.lessons]);

  const startMission = useCallback((id: string) => {
    const m = MISSIONS.find((x) => x.id === id);
    if (!m || state.missions[id] === "active" || state.missions[id] === "done") return;
    setState((s) => {
      if (s.missions[id] === "active" || s.missions[id] === "done") return s;
      return { ...s, missions: { ...s.missions, [id]: "active" } };
    });
    window.__lovableEvents?.track?.("project.mission_started", { mission_id: id, cadence: m.cadence });
    say(`Mission started: ${m.title}. Mark it done when you've completed it in real life.`, "thinking");
  }, [say, state.missions]);

  const completeMission = useCallback((id: string) => {
    const m = MISSIONS.find((x) => x.id === id);
    if (!m || state.missions[id] === "done") return;
    setState((s) => {
      if (s.missions[id] === "done") return s;
      let next: DemoState = { ...s, missions: { ...s.missions, [id]: "done" } };
      if (m.challengeId) next = { ...next, contributions: { ...next.contributions, [m.challengeId]: (next.contributions[m.challengeId] ?? 0) + 1 } };
      return award(next, m.xp, { kind: "mission", label: m.title, xp: m.xp });
    });
    window.__lovableEvents?.track?.("project.mission_completed", { mission_id: id, cadence: m.cadence });
    toast.success(`Mission complete · +${m.xp} XP`, { description: m.impact });
    say(`Real-world impact! ${m.impact}`, "celebrate");
  }, [award, say, state.missions]);

  const claimReward = useCallback((id: string) => {
    const r = REWARDS.find((x) => x.id === id);
    if (!r || state.claimed.includes(id) || state.xp < r.xp) return;
    setState((s) => {
      if (s.claimed.includes(id) || s.xp < r.xp) return s;
      return { ...s, claimed: [...s.claimed, id], history: [{ id: crypto.randomUUID(), kind: "reward" as const, label: `Claimed ${r.name}`, xp: 0, at: Date.now() }, ...s.history] };
    });
    window.__lovableEvents?.track?.("project.reward_claimed", { reward_id: id, reward_kind: r.kind });
    toast.success(`${r.name} claimed`, { description: "It is now in your profile collection." });
    say(`Nice — ${r.name} is yours. Wear it proudly!`, "celebrate");
  }, [say, state.claimed, state.xp]);

  const level = levelFromXp(state.xp).level;
  const chestsAvailable = Math.max(0, level - 1 - state.chestsOpened);

  const openChest = useCallback(() => {
    if (chestsAvailable <= 0) return null;
    const loot = CHEST_LOOT[state.chestsOpened % CHEST_LOOT.length] ?? { label: "Bonus 30 XP", xp: 30 };
    setState((s) => award({ ...s, chestsOpened: s.chestsOpened + 1 }, loot.xp, { kind: "chest", label: `Opened Reward Chest: ${loot.label}`, xp: loot.xp }));
    return loot;
  }, [award, chestsAvailable, state.chestsOpened]);

  const setProfile = useCallback((patch: Partial<Pick<DemoState, "name" | "avatar" | "buddyTips">>) => setState((s) => ({ ...s, ...patch })), []);
  const setLogo = useCallback((logo: string | null) => setState((s) => ({ ...s, logo })), []);
  const reset = useCallback(() => {
    setState((s) => ({ ...SEED, logo: s.logo }));
    say("Fresh start! Your journey has been reset to the demo beginning.", "calm");
  }, [say]);

  const value = useMemo<Ctx>(() => ({ state, buddy, chestsAvailable, completeLesson, startMission, completeMission, claimReward, openChest, setProfile, setLogo, say, reset }),
    [state, buddy, chestsAvailable, completeLesson, startMission, completeMission, claimReward, openChest, setProfile, setLogo, say, reset]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}

export function challengeProgress(id: string, contributions: Record<string, number>) {
  const c = CHALLENGES.find((x) => x.id === id);
  if (!c) return { value: 0, pct: 0 };
  const value = c.base + (contributions[id] ?? 0);
  return { value, pct: Math.min(100, (value / c.goal) * 100) };
}

export function journeyStats(lessons: number[]) {
  const total = WORLDS.reduce((a, w) => a + w.lessons.length, 0);
  const done = WORLDS.reduce((a, w, i) => a + Math.min(lessons[i] ?? 0, w.lessons.length), 0);
  const worldsDone = WORLDS.filter((w, i) => (lessons[i] ?? 0) >= w.lessons.length).length;
  const current = Math.min(worldsDone, WORLDS.length - 1);
  return { total, done, pct: (done / total) * 100, worldsDone, current };
}
