import { useEffect, useRef, useState } from "react";

export function useYouTubeApi(
  elementId: string,
  videoId: string,
  onState: (s: string) => void
) {
  const [player, setPlayer] = useState<any>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const interval = setInterval(() => {
      const el = document.getElementById(elementId);
      if (!el) return;

      if (!window.YT) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }

      if (window.YT?.Player) {
        clearInterval(interval);

        const p = new window.YT.Player(elementId, {
          host: "https://www.youtube-nocookie.com",
          videoId,
          events: {
            onStateChange: (e: any) => {
              const map: any = {
                "-1": "unstarted",
                "0": "ended",
                "1": "playing",
                "2": "paused",
                "3": "buffering",
                "5": "cued",
              };
              onState(map[e.data]);
            },
          },
        });

        setPlayer(p);
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return { player };
}
