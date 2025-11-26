import { useTracker } from "../tracker/useTracker";

export default function EventList() {
  const { events, clear } = useTracker();

  return (
    <div className="events">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ color: "var(--muted)", fontSize: 13 }}>{events.length} events</div>
        <button className="btn ghost" onClick={clear}>Clear</button>
      </div>

      <div style={{ marginTop: 12 }}>
        {events.length === 0 && <div style={{ color: "var(--muted)" }}>No events yet</div>}
        {events.map((e) => (
          <div className="event-item" key={e.id}>
            <div style={{ fontWeight:600 }}>{e.type}</div>
            <div style={{ fontSize:12, color:"var(--muted)", marginTop:6 }}>
              {new Date(e.timestamp).toLocaleString()} — {JSON.stringify(e.meta)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
