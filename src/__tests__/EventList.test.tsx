import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import EventList from "../components/EventList/EventList";
import { Tracker } from "../tracker/TrackerService";
import { AuthProvider } from "../auth/AuthProvider";

describe("EventList", () => {
  it("shows no events and then events", () => {
    Tracker.clear();
    render(
      <AuthProvider>
        <EventList />
      </AuthProvider>
    );
    expect(screen.getByText(/No events yet/i)).toBeInTheDocument();

    Tracker.push({ type: "play" });
    expect(screen.queryByText(/No events yet/i)).not.toBeInTheDocument();
    expect(screen.getByText(/play/)).toBeInTheDocument();
  });
});
