import { describe, it, expect, beforeEach } from "vitest";
import { Tracker } from "../tracker/TrackerService";

describe("TrackerService", () => {
  beforeEach(() => Tracker.clear());

  it("pushes and lists events", () => {
    const e1 = Tracker.push({ type: "play", meta: { a: 1 } });
    const e2 = Tracker.push({ type: "pause" });
    const list = Tracker.list();
    expect(list.length).toBe(2);
    expect(list[0].id).toBe(e2.id);
    expect(list[1].id).toBe(e1.id);
  });

  it("subscribes and notifies", () => {
    let notified: any[] = [];
    const unsub = Tracker.subscribe((events) => (notified = events));
    expect(notified).toBeDefined();
    Tracker.push({ type: "play" });
    expect(notified.length).toBeGreaterThanOrEqual(1);
    unsub();
  });

  it("clears events", () => {
    Tracker.push({ type: "play" });
    Tracker.clear();
    expect(Tracker.list()).toHaveLength(0);
  });
});
