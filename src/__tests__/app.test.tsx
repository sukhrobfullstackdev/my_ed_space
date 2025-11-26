import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import App from "../App";
import { Tracker } from "../tracker/TrackerService";

class MockPlayer {
  options: any;
  constructor(containerId: string, options: any) {
    this.options = options;
    setTimeout(() => options.events?.onReady?.({ target: this }), 0);
  }
  playVideo() { this.options.events?.onStateChange?.({ data: 1 }); }
  pauseVideo() { this.options.events?.onStateChange?.({ data: 2 }); }
  seekTo(s: number) {}
  destroy() {}
}

describe("App integration", () => {
  beforeEach(() => {
    Tracker.clear();
    (window as any).YT = { Player: MockPlayer };
    (window as any).__YT_API_LOADED__ = true;
  });

  it("login reveals player and interactions create events", async () => {
    render(<App />);
    const btn = screen.getByRole("button");
    expect(btn).toHaveTextContent("Login");
    fireEvent.click(btn);
    expect(btn).toHaveTextContent("Logout");

    const play = await screen.findByTestId("btn-play");
    await act(async () => {
      fireEvent.click(play);
      await new Promise((r) => setTimeout(r, 10));
    });

    const events = Tracker.list();
    expect(events.some(e => e.type === "play")).toBeTruthy();
  });
});
