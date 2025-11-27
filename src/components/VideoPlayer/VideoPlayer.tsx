import { useState } from "react";

import { Play, Pause, FastForward } from "lucide-react";

import "./VideoPlayer.css";
import { useTracker } from "../../tracker/useTracker";
import { useYouTubeApi } from "../../video/useYouTubeApi";

export default function VideoPlayer({ videoId }: { videoId: string }) {
  const { push } = useTracker();

  const { player } = useYouTubeApi("yt-player", videoId, (state) => {
    if (state === "playing") {
      push({ type: "play", meta: { source: "youtube" } });
    }
    if (state === "paused") {
      push({ type: "pause", meta: { source: "youtube" } });
    }
  });

  const [seek, setSeek] = useState(0);

  const doPlay = () => {
    try {
      player?.playVideo?.();
    } catch (err) {
      console.error("[VideoPlayer] Failed to play video:", err);
    }
    push({ type: "play", meta: { source: "ui" } });
  };

  const doPause = () => {
    try {
      player?.pauseVideo?.();
    } catch (err) {
      console.error("[VideoPlayer] Failed to pause video:", err);
    }
    push({ type: "pause", meta: { source: "ui" } });
  };

  const doSeek = (value: number) => {
    try {
      if (isNaN(value)) throw new Error("Invalid seek value: " + value);
      player?.seekTo?.(value);
    } catch (err) {
      console.error("[VideoPlayer] Failed to seek video:", err);
    }
    push({ type: "seek", meta: { to: value, source: "ui" } });
  };

  return (
    <div>
      <div className="player-wrapper">
        <div id="yt-player" key="youtube-player-root" />
      </div>

      <div className="controls">
        <button className="btn" onClick={doPlay} data-testid="btn-play">
          <Play size={18} /> Play
        </button>

        <button className="btn btn-ghost" onClick={doPause} data-testid="btn-pause">
          <Pause size={18} /> Pause
        </button>

        <input
          type="number"
          value={seek}
          onChange={(e) => setSeek(Number(e.target.value))}
          className="seek-input"
          data-testid="input-seek"
        />

        <button className="btn" onClick={() => doSeek(seek)} data-testid="btn-seek">
          <FastForward size={18} /> Seek
        </button>

        <div className="mode-label">
          {player ? "YouTube mode" : "Fallback mode"}
        </div>
      </div>
    </div>
  );
}
