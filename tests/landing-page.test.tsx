import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LandingPage from "../components/landing-page";

describe("SophiLab landing page", () => {
  it("presents the research motion-platform proposition and consultation route", () => {
    render(<LandingPage />);

    expect(screen.getByRole("heading", { name: /为科研而生的沉浸式运动模拟平台/ })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "预约方案咨询" }).some((link) => link.getAttribute("href") === "#contact")).toBe(true);
    expect(screen.getByRole("heading", { name: "飞行模拟" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "驾驶模拟" })).toBeInTheDocument();
  });

  it("uses the supplied laboratory photographs for the platform choices", () => {
    render(<LandingPage />);

    expect(screen.getByRole("button", { name: /紧凑型单人座舱/ }).style.backgroundImage).toContain("/images/05.jpg");
    expect(screen.getByRole("button", { name: /全尺度研究舱/ }).style.backgroundImage).toContain("/images/03.jpg");
    expect(screen.getByRole("button", { name: /联合实验平台/ }).style.backgroundImage).toContain("/images/04.jpg");
  });

  it("uses the DCS image for the flight-simulation scene", () => {
    render(<LandingPage />);

    const flightScene = screen.getByRole("heading", { name: "飞行模拟" }).closest("article");
    expect(flightScene?.querySelector<HTMLElement>(".scene-image")?.style.backgroundImage).toContain("/images/DCS.png");
  });

  it("keeps the hero headline visible on a mobile viewport", () => {
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 390 });
    render(<LandingPage />);

    expect(screen.getByRole("heading", { name: /为科研而生的沉浸式运动模拟平台/ })).not.toHaveStyle({ opacity: "0" });
  });

  it("labels the motion base as a configurable two-to-six degree-of-freedom platform", () => {
    render(<LandingPage />);

    expect(screen.getByRole("heading", { name: /2-6自由度，精准复现/ })).toBeInTheDocument();
  });

  it("uses the cropped simulator GIF in the motion-base card", () => {
    render(<LandingPage />);

    expect(screen.getByRole("img", { name: "2-6自由度运动模拟平台演示" }).getAttribute("src")).toContain(
      "/images/simulator-loop-2x-optimized.gif",
    );
  });
});
