import React, { useState } from "react";
import { useYouTubeApi } from "../video/useYouTubeApi";
import { useTracker } from "../tracker/useTracker";

import { Play, Pause, FastForward } from "lucide-react";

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
    } catch {}
    push({ type: "play", meta: { source: "ui" } });
  };

  const doPause = () => {
    try {
      player?.pauseVideo?.();
    } catch {}
    push({ type: "pause", meta: { source: "ui" } });
  };

  const doSeek = (value: number) => {
    try {
      player?.seekTo?.(value);
    } catch {}
    push({ type: "seek", meta: { to: value, source: "ui" } });
  };

  return (
    <div>
      <div
        className="player-wrapper"
        style={{
          width: "100%",
          height: 420,
          background: "#000",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <div
  id="yt-player"
  style={{ width: "100%", height: "100%" }}
  key="youtube-player-root"
/>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "14px 10px",
          background: "rgba(255,255,255,0.65)",
          backdropFilter: "blur(18px)",
          borderRadius: "12px",
          marginTop: 12,
          boxShadow: "0 8px 20px rgba(0,0,0,0.05)"
        }}
      >
        <button style={btn} onClick={doPlay} data-testid="btn-play">
          <Play size={18} /> Play
        </button>

        <button style={btnGhost} onClick={doPause} data-testid="btn-pause">
          <Pause size={18} /> Pause
        </button>

        <input
          type="number"
          value={seek}
          onChange={(e) => setSeek(Number(e.target.value))}
          className="input"
          data-testid="input-seek"
          style={{
            padding: "8px 12px",
            borderRadius: "10px",
            border: "1px solid #e2e5ea",
            width: 80,
            fontSize: 14
          }}
        />

        <button style={btn} onClick={() => doSeek(seek)} data-testid="btn-seek">
          <FastForward size={18} /> Seek
        </button>

        <div style={{ marginLeft: "auto", fontSize: 13, color: "#8a8f98" }}>
          {player ? "YouTube mode" : "Fallback mode"}
        </div>
      </div>
    </div>
  );
}

const btn: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  padding: "8px 16px",
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  background: "#0071e3",
  color: "#fff",
  fontWeight: 500,
  fontSize: 14,
  boxShadow: "0 6px 16px rgba(0,125,255,0.2)",
  transition: "all 0.15s ease",
};

const btnGhost: React.CSSProperties = {
  ...btn,
  background: "transparent",
  border: "1px solid rgba(0,0,0,0.08)",
  color: "#0071e3",
  boxShadow: "none"
};
