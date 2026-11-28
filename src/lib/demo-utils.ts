import { LEADERS, REWARDS, type Reward } from "./data";
import { levelFromXp } from "./progress";
import type { DemoState } from "./store";

export function rewardStatus(reward: Reward, xp: number, claimed: string[]) {
  return claimed.includes(reward.id) ? "claimed" : xp >= reward.xp ? "available" : "locked";
}

export function availableChests(xp: number, opened: number) {
  return Math.max(0, levelFromXp(xp).level - 1 - opened);
}

export function rankings(state: DemoState, period: "all" | "week", school = "all", now = Date.now()) {
  const weekly = state.history.filter((h) => h.at >= now - 7 * 86_400_000).reduce((sum, h) => sum + h.xp, 0);
  const rows = [
    ...LEADERS.map((l, i) => ({ ...l, id: `sample-${i}`, self: false })),
    { id: "you", name: state.name, school: "Personal demo", xp: state.xp, weekly,
      missions: Object.values(state.missions).filter((m) => m === "done").length, avatar: state.avatar, self: true },
  ];
  return rows.filter((l) => school === "all" || l.school === school || l.self)
    .sort((a, b) => (period === "week" ? b.weekly - a.weekly : b.xp - a.xp) || a.name.localeCompare(b.name))
    .map((l, i) => ({ ...l, rank: i + 1, score: period === "week" ? l.weekly : l.xp }));
}

export function collectedRewards(claimed: string[]) {
  return REWARDS.filter((r) => claimed.includes(r.id));
}

export function healthAdvice(aqi: number) {
  if (aqi <= 50) return "Air quality is generally satisfactory. Enjoy outdoor activity while staying aware of local conditions.";
  if (aqi <= 100) return "Most people can continue outdoor activities. If you are unusually sensitive to pollution, consider reducing prolonged or intense exertion.";
  if (aqi <= 150) return "Children, older adults and people with heart or lung conditions should reduce prolonged or intense outdoor exertion.";
  if (aqi <= 200) return "Everyone should reduce prolonged or intense outdoor exertion; sensitive groups should avoid it.";
  return "Avoid outdoor exertion and follow guidance from local health authorities. Sensitive groups should stay in cleaner indoor air.";
}