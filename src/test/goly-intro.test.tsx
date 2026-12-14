import { StrictMode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GolyIntro } from "@/components/goly-intro";

describe("First-session intro", () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.useFakeTimers();
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("automatically leaves the intro within 1500 milliseconds, including StrictMode", () => {
    render(
      <StrictMode>
        <GolyIntro />
      </StrictMode>,
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("can be skipped immediately", () => {
    render(<GolyIntro />);
    fireEvent.click(screen.getByRole("button", { name: "تخطي" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not repeat on navigation or remount within the same session", () => {
    const first = render(<GolyIntro />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    first.unmount();
    render(<GolyIntro />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not display the animated intro when reduced motion is requested", () => {
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      ...original(query),
      matches: true,
    }));
    render(<GolyIntro />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("leaves the app accessible when session storage is blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage blocked");
    });
    render(<GolyIntro />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
