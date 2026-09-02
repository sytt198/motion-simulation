import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import LandingPage from "../components/landing-page";

describe("SophiLab landing page", () => {
  it("presents the multi-simulator proposition and contact routes", () => {
    render(<LandingPage />);

    expect(screen.getByRole("heading", { name: /为科研而生的多场景模拟平台/ })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "联系我们" }).some((link) => link.getAttribute("href") === "#contact")).toBe(true);
    expect(screen.getByRole("link", { name: "联系我们 bobwu@profabx.com" })).toHaveAttribute("href", "mailto:bobwu@profabx.com");
    expect(screen.getByRole("heading", { name: "飞行模拟" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "驾驶模拟" })).toBeInTheDocument();
  });

  it("switches the complete page copy between Chinese and English", () => {
    render(<LandingPage />);

    fireEvent.click(screen.getByRole("button", { name: "English" }));

    expect(screen.getByRole("heading", { name: /Simulation Platforms Built for Research/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Capabilities" })).toHaveAttribute("href", "#platforms");
    expect(screen.getAllByRole("link", { name: "Contact us" }).some((link) => link.getAttribute("href") === "#contact")).toBe(true);
    expect(screen.getByRole("link", { name: "Contact us bobwu@profabx.com" })).toHaveAttribute("href", "mailto:bobwu@profabx.com");

    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(screen.getByRole("heading", { name: /为科研而生的多场景模拟平台/ })).toBeInTheDocument();
  });

  it("switches between the existing and dynamic simulator GIFs without concurrent hero layers", () => {
    vi.useFakeTimers();
    render(<LandingPage />);

    const heroVisual = document.querySelectorAll<HTMLElement>(".hero-visual");
    expect(heroVisual).toHaveLength(1);
    expect(heroVisual[0]?.style.backgroundImage).toContain("/images/simulator-loop-2x-optimized.gif");
    act(() => vi.advanceTimersByTime(10_000));
    expect(document.querySelector<HTMLElement>(".hero-visual")?.style.backgroundImage).toContain("/images/动态模拟器-loop.gif");
    vi.useRealTimers();
    expect(screen.getByRole("heading", { name: "动态汽车模拟器" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "静态汽车模拟器" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "飞行模拟器" })).toBeInTheDocument();
    expect(screen.getByText("车辆动力学 / 操纵响应数据")).toBeInTheDocument();
    expect(screen.getByText("视线行为 / 反应时间数据")).toBeInTheDocument();
    expect(screen.getByText("飞行姿态 / 操纵负荷数据")).toBeInTheDocument();
  });

  it("uses the supplied laboratory photographs for the platform choices", () => {
    render(<LandingPage />);

    expect(screen.getByRole("button", { name: /紧凑型单人座舱/ }).style.backgroundImage).toContain("/images/05.jpg");
    expect(screen.getByRole("button", { name: /全尺度研究舱/ }).style.backgroundImage).toContain("/images/cgi-dynamic-simulator.jpg");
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

    expect(screen.getByRole("heading", { name: /为科研而生的多场景模拟平台/ })).not.toHaveStyle({ opacity: "0" });
  });

  it("uses the requested simulator titles for the dynamic and static platforms", () => {
    render(<LandingPage />);

    expect(screen.getByRole("heading", { name: /动态座舱，高保真任务/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /6自由度，精准复现/ })).toBeInTheDocument();
  });

  it("uses a static CGI capture for the dynamic simulator card and supplied logo assets", () => {
    render(<LandingPage />);

    const dynamicGroup = screen.getByRole("heading", { name: "动态汽车模拟器" }).closest("section");
    expect(dynamicGroup?.querySelector('img[alt="动态汽车模拟器 平台"]')?.getAttribute("src")).toContain("/images/CGI动态模拟器.png");
    expect(screen.getAllByRole("img", { name: "ProFab Logo" })).toHaveLength(2);
    expect(screen.getAllByRole("img", { name: "ProFab Logo" }).every((logo) => logo.getAttribute("src")?.includes("/images/profab.png"))).toBe(true);
    expect(screen.getAllByText("SophiLab")).toHaveLength(2);
  });

  it("varies the right-hand accent-card positions for each simulator type", () => {
    render(<LandingPage />);

    const dynamic = screen.getByRole("region", { name: "动态汽车模拟器" });
    const staticSimulator = screen.getByRole("region", { name: "静态汽车模拟器" });
    const flight = screen.getByRole("region", { name: "飞行模拟器" });

    expect(dynamic.querySelector('[data-card="data"]')).toHaveClass("bento-accent");
    expect(staticSimulator.querySelector('[data-card="control"]')).toHaveClass("bento-accent");
    expect(flight.querySelector('[data-card="perception"]')).toHaveClass("bento-accent");
  });
});
