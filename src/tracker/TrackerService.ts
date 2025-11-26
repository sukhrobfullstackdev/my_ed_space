export type VideoEvent = {
  id: string;
  type: "play" | "pause" | "seek";
  timestamp: string;
  meta?: Record<string, any>;
};

type Subscriber = (events: VideoEvent[]) => void;

class TrackerService {
  private events: VideoEvent[] = [];
  private subs = new Set<Subscriber>();

  push(event: Omit<VideoEvent, "id" | "timestamp">) {
    const e: VideoEvent = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2,7)}`,
      timestamp: new Date().toISOString(),
      ...event,
    };
    this.events = [e, ...this.events];
    this.notify();
    return e;
  }

  list() {
    return [...this.events];
  }

  clear() {
    this.events = [];
    this.notify();
  }

  subscribe(fn: Subscriber) {
    this.subs.add(fn);
    fn(this.list());
    return () => this.subs.delete(fn);
  }

  private notify() {
    const snapshot = this.list();
    this.subs.forEach((s) => s(snapshot));
  }
}

export const Tracker = new TrackerService();