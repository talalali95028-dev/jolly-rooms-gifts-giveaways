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
    render(
      <GolyIntro>
        <main>Existing home</main>
      </GolyIntro>,
    );
    expect(screen.queryByRole("main")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "تخطي" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveTextContent("Existing home");
    expect(document.body.style.overflow).not.toBe("hidden");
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
    render(
      <GolyIntro>
        <main>Existing home</main>
      </GolyIntro>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("main")).toBeVisible();
  });

  it("leaves the app accessible when session storage is blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage blocked");
    });
    render(
      <GolyIntro>
        <main>Existing home</main>
      </GolyIntro>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("main")).toBeVisible();
  });
  it("opens a new session once and supports Escape", () => {
    render(
      <GolyIntro>
        <main>Existing home</main>
      </GolyIntro>,
    );
    expect(sessionStorage.getItem("goly-ultra-intro-seen")).toBe("1");
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.getByRole("main")).toBeVisible();
  });
  it("does not unmount existing state when the intro completes", () => {
    const mounted = vi.fn();
    function Home() {
      mounted();
      return <main>Existing home</main>;
    }
    render(
      <GolyIntro>
        <Home />
      </GolyIntro>,
    );
    const calls = mounted.mock.calls.length;
    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(screen.getByRole("main")).toBeVisible();
    expect(mounted.mock.calls.length).toBe(calls);
  });
});
