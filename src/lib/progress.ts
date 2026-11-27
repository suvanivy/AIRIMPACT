export const XP_PER_LEVEL = 250;

export function levelFromXp(xp: number) {
  const safe = Math.max(0, Math.floor(xp));
  const level = Math.floor(safe / XP_PER_LEVEL) + 1;
  const into = safe % XP_PER_LEVEL;
  return { level, into, needed: XP_PER_LEVEL, pct: (into / XP_PER_LEVEL) * 100 };
}

export const LEVEL_TITLES = [
  "Air Curious",
  "Clean Air Scout",
  "Breath Keeper",
  "Sky Guardian",
  "Air Champion",
  "Resilience Leader",
  "Forward Visionary",
];

export function levelTitle(level: number) {
  return LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)] ?? "Air Curious";
}

/** A world is unlocked when it is the first world or the previous world is fully learned. */
export function isWorldUnlocked(index: number, lessonsDone: number[], lessonsPerWorld: number[]) {
  if (index === 0) return true;
  const prevDone = lessonsDone[index - 1] ?? 0;
  const prevTotal = lessonsPerWorld[index - 1] ?? Infinity;
  return prevDone >= prevTotal;
}

export function aqiBand(aqi: number) {
  if (aqi <= 50) return { label: "Good", tone: "good" as const };
  if (aqi <= 100) return { label: "Moderate", tone: "moderate" as const };
  if (aqi <= 150) return { label: "Unhealthy for sensitive groups", tone: "sensitive" as const };
  if (aqi <= 200) return { label: "Unhealthy", tone: "unhealthy" as const };
  return { label: "Very unhealthy", tone: "hazard" as const };
}
