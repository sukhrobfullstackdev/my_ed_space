import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, beforeEach, expect } from "vitest";
import VideoPlayer from "../components/VideoPlayer/VideoPlayer";
import { AuthProvider } from "../auth/AuthProvider";
import { Tracker } from "../tracker/TrackerService";

class MockPlayer {
  options: any;
  constructor(containerId: string, options: any) {
    this.options = options;
    const el = document.getElementById(containerId) || (() => {
      const d = document.createElement("div");
      d.id = containerId;
      document.body.appendChild(d);
      return d;
    })();

    setTimeout(() => {
      options.events?.onReady?.({ target: this });
    }, 0);
  }
  playVideo() {
    this.options.events?.onStateChange?.({ data: 1 });
  }
  pauseVideo() {
    this.options.events?.onStateChange?.({ data: 2 });
  }
  destroy() {}
}

describe("VideoPlayer (with mocked YT)", () => {
  beforeEach(() => {
    Tracker.clear();

    (window as any).YT = { Player: MockPlayer };
    (window as any).__YT_API_LOADED__ = true;
  });

  it("renders player and fallback controls", async () => {
    render(
      <AuthProvider>
        <VideoPlayer videoId="x" />
      </AuthProvider>
    );

    const play = await screen.findByTestId("btn-play");
    const pause = screen.getByTestId("btn-pause");
    const input = screen.getByTestId("input-seek");
    const seekBtn = screen.getByTestId("btn-seek");

    await act(async () => {
      fireEvent.click(play);
      await new Promise((r) => setTimeout(r, 10));
    });

    await act(async () => {
      fireEvent.click(pause);
    });

    fireEvent.change(input, { target: { value: "12" } });
    fireEvent.click(seekBtn);

    const events = Tracker.list();
    const types = events.map((e) => e.type);
    expect(types).toContain("play");
    expect(types).toContain("pause");
    expect(types).toContain("seek");
  });
});
