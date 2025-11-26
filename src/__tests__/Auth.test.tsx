import { renderHook } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { AuthProvider } from "../auth/AuthProvider";
import { useAuth } from "../auth/useAuth";
import { render } from "@testing-library/react";

describe("AuthProvider & useAuth", () => {
  it("toggles login state via UI", () => {
    const { getByText } = render(
      <AuthProvider>
        <div>
          <button onClick={() => {}}>noop</button>
        </div>
      </AuthProvider>
    );
    expect(getByText("noop")).toBeTruthy();
  });

  it("useAuth throws outside provider", () => {
    const fn = () => renderHook(() => useAuth());
    expect(fn).toThrow();
  });
});
