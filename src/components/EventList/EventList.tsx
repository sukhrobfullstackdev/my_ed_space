
import { useTracker } from "../../tracker/useTracker";
import "./EventList.css";

export default function EventList() {
  const { events, clear } = useTracker();

  return (
    <div className="events">
      <div className="events-header">
        <div className="events-count">{events.length} events</div>
        <button className="btn ghost" onClick={clear}>Clear</button>
      </div>

      <div className="events-list">
        {events.length === 0 && (
          <div className="events-empty">No events yet</div>
        )}

        {events.map((e) => (
          <div className="event-item" key={e.id}>
            <div className="event-item-title">{e.type}</div>
            <div className="event-item-meta">
              {new Date(e.timestamp).toLocaleString()} — {JSON.stringify(e.meta)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
