import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import LoginControls from "../components/LoginControls/LoginControls";
import { AuthProvider } from "../auth/AuthProvider";

describe("LoginControls", () => {
  it("renders login and toggles", () => {
    render(
      <AuthProvider>
        <LoginControls />
      </AuthProvider>
    );
    const btn = screen.getByRole("button");
    expect(btn).toHaveTextContent("Login");
    fireEvent.click(btn);
    expect(btn).toHaveTextContent("Logout");
    fireEvent.click(btn);
    expect(btn).toHaveTextContent("Login");
  });
});
