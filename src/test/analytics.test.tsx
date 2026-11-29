import { act, renderHook, waitFor } from "@testing-library/react";
import { StrictMode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { DemoProvider, useDemo } from "@/lib/store";

function setup() {
  return renderHook(() => useDemo(), {
    wrapper: ({ children }) => (
      <StrictMode>
        <DemoProvider>{children}</DemoProvider>
      </StrictMode>
    ),
  });
}

describe("learner analytics", () => {
  const track = vi.fn();

  beforeEach(() => {
    localStorage.clear();
    track.mockClear();
    window.__lovableEvents = { track };
  });

  it("tracks a mission start once", async () => {
    const { result } = setup();

    act(() => result.current.startMission("skip-trip"));
    await waitFor(() =>
      expect(track).toHaveBeenCalledWith("project.mission_started", {
        mission_id: "skip-trip",
        cadence: "daily",
      }),
    );

    act(() => result.current.startMission("skip-trip"));
    expect(track).toHaveBeenCalledTimes(1);
  });

  it("tracks a mission completion once", async () => {
    const { result } = setup();

    act(() => result.current.completeMission("transit"));
    await waitFor(() =>
      expect(track).toHaveBeenCalledWith("project.mission_completed", {
        mission_id: "transit",
        cadence: "daily",
      }),
    );

    act(() => result.current.completeMission("transit"));
    expect(track).toHaveBeenCalledTimes(1);
  });

  it("tracks completed lesson progress", async () => {
    const { result } = setup();

    act(() => result.current.completeLesson(1));

    await waitFor(() =>
      expect(track).toHaveBeenCalledWith("project.lesson_completed", {
        world_id: "smoke",
        lesson_number: 2,
        world_completed: false,
      }),
    );
    expect(track).toHaveBeenCalledTimes(1);
  });

  it("tracks an eligible reward claim once", async () => {
    const { result } = setup();

    act(() => result.current.claimReward("street-smart"));
    await waitFor(() =>
      expect(track).toHaveBeenCalledWith("project.reward_claimed", {
        reward_id: "street-smart",
        reward_kind: "Badge",
      }),
    );

    act(() => result.current.claimReward("street-smart"));
    expect(track).toHaveBeenCalledTimes(1);
  });
});
