import { describe, expect, it } from "vitest";
import { aqiBand, isWorldUnlocked, levelFromXp } from "@/lib/progress";

describe("progression rules", () => {
  it("levels up every 250 XP", () => {
    expect(levelFromXp(0).level).toBe(1);
    expect(levelFromXp(249).level).toBe(1);
    expect(levelFromXp(250).level).toBe(2);
    expect(levelFromXp(620)).toMatchObject({ level: 3, into: 120 });
  });
  it("locks a world until the previous one is complete", () => {
    expect(isWorldUnlocked(0, [0], [3])).toBe(true);
    expect(isWorldUnlocked(1, [2, 0], [3, 3])).toBe(false);
    expect(isWorldUnlocked(1, [3, 0], [3, 3])).toBe(true);
  });
  it("bands AQI values", () => {
    expect(aqiBand(42).label).toBe("Good");
    expect(aqiBand(101).tone).toBe("sensitive");
  });
});
