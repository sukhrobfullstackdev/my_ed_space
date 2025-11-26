import { useEffect, useState } from "react";
import { Tracker, VideoEvent } from "./TrackerService";

export function useTracker() {
  const [events, setEvents] = useState<VideoEvent[]>(() => Tracker.list());

  useEffect(() => {
    const unsub = Tracker.subscribe(setEvents);
    return unsub;
  }, []);

  return {
    events,
    push: (e: Omit<VideoEvent, "id" | "timestamp">) => Tracker.push(e),
    clear: () => Tracker.clear(),
  };
}
