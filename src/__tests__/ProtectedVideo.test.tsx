import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ProtectedVideo from "../components/ProtectedVideo/ProtectedVideo";
import { AuthProvider } from "../auth/AuthProvider";

describe("ProtectedVideo", () => {
  it("shows gate when not logged in", () => {
    render(
      <AuthProvider>
        <ProtectedVideo videoId="abc" />
      </AuthProvider>
    );
    expect(screen.getByText(/Sign in required/i)).toBeInTheDocument();
  });
});
