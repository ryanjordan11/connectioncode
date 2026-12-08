import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LandingTopBar } from "@/components/LandingTopBar";
import { TopBar } from "@/components/TopBar";
import { AppTopBar } from "@/components/AppTopBar";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { VideoIntro } from "@/components/VideoIntro";
import { TestimonialsSection } from "@/components/TestimonialsSection";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children, ...props }: React.PropsWithChildren<{ to: string }>) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));
vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ session: null, loading: false }) }));

beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    setItem: (key: string, value: string) => storage.set(key, value),
    getItem: (key: string) => storage.get(key) ?? null,
    clear: () => storage.clear(),
  });
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("shared branding", () => {
  it.each([LandingTopBar, TopBar, AppTopBar, SiteFooter])("labels the home link", (Component) => {
    render(<Component />);
    const home = screen.getByRole("link", { name: "connectioncode.xyz home" });
    expect(home).toHaveAttribute("href", "/");
    expect(home).toHaveTextContent("connectioncode.xyz");
  });

  it("renders the text logo and neutral testimonials", () => {
    const { container } = render(
      <>
        <Logo />
        <TestimonialsSection />
      </>,
    );
    expect(screen.getByText("connectioncode.xyz")).toBeInTheDocument();
    expect(screen.getByText(/Teams using connectioncode\.xyz/)).toBeInTheDocument();
    expect(container.querySelector("video")).toBeNull();
  });

  it("renders the footer wordmark", () => {
    const { container } = render(<SiteFooter />);
    expect(container.querySelector(".wordmark")).toHaveTextContent("connectioncode.xyz");
  });
});

describe("intro", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
      setTimeout(callback, 0),
    );
    vi.stubGlobal("cancelAnimationFrame", clearTimeout);
  });

  it("retains the existing skip storage key", () => {
    const onComplete = vi.fn();
    const { container } = render(<VideoIntro onComplete={onComplete} />);
    expect(screen.getByRole("heading", { name: "connectioncode.xyz" })).toHaveTextContent(
      "connectioncode.xyz",
    );
    expect(container.querySelector("video")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Skip video intro" }));
    expect(localStorage.getItem("000labs.intro.seen")).toBe("true");
    expect(onComplete).toHaveBeenCalledOnce();
  });

  it("reveals enter and completes after the transition", () => {
    const onComplete = vi.fn();
    render(<VideoIntro onComplete={onComplete} />);
    act(() => {
      vi.advanceTimersByTime(1);
    });
    act(() => {
      vi.advanceTimersByTime(2200);
    });
    fireEvent.click(screen.getByRole("button", { name: "ENTER THE LAB" }));
    expect(onComplete).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(520);
    });
    expect(localStorage.getItem("000labs.intro.seen")).toBe("true");
    expect(onComplete).toHaveBeenCalledOnce();
  });
});
