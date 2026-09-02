"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  Compass,
  Eye,
  Gauge,
  Menu,
  Monitor,
  MoveUpRight,
  Plane,
  Radar,
  Route,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { staticAssetPath } from "../lib/static-asset-path";

gsap.registerPlugin(ScrollTrigger);

const heroImage = staticAssetPath("/images/simulator-loop-2x-optimized.gif");
const dcsImage = staticAssetPath("/images/DCS.png");
const simulatorImage = staticAssetPath("/images/sophilab-hero.png");
const dynamicSimulatorGif = staticAssetPath("/images/动态模拟器-loop.gif");
const cgiDynamicSimulatorImage = staticAssetPath("/images/CGI动态模拟器.png");
const dynamicSimulatorStill = staticAssetPath("/images/cgi-dynamic-simulator.jpg");
const staticCarImage = staticAssetPath("/images/静态模拟器.jpg");
const flightSimulatorImage = staticAssetPath("/images/飞行模拟器.jpg");
const profabLogo = staticAssetPath("/images/profab.png");
const heroImages = [heroImage, dynamicSimulatorGif];

type Language = "zh" | "en";

const englishCopy: Record<string, string> = {
  "首页": "Home",
  "主导航": "Main navigation",
  "平台能力": "Capabilities",
  "应用场景": "Applications",
  "定制交付": "Custom Delivery",
  "联系我们": "Contact us",
  "打开菜单": "Open menu",
  "关闭菜单": "Close menu",
  "动态汽车 · 静态汽车 · 飞行模拟 / 高校实验室解决方案": "Dynamic Vehicle · Static Vehicle · Flight Simulation / Solutions for Academic Labs",
  "为科研而生的多场景模拟平台": "Simulation Platforms Built for Research",
  "覆盖动态汽车、静态汽车与飞行模拟，构建可重复、可量化、可扩展的实验环境。": "For dynamic vehicles, static vehicles and flight simulation—building repeatable, measurable and scalable experimental environments.",
  "探索平台能力": "Explore capabilities",
  "面向人因工程、车辆工程、航空航天、自动化、智能驾驶": "For human factors, vehicle engineering, aerospace, automation and intelligent driving",
  "向下探索": "Explore below",
  "系统能力": "System capabilities",
  "从运动控制到实验数据，每一层都为研究服务。": "From motion control to experimental data, every layer serves research.",
  "按研究假设组织硬件、软件与感知系统，不以固定产品限制实验边界。": "Hardware, software and sensing systems are organized around your hypotheses, without fixed-product constraints.",
  "模拟器": "Simulator",
  "动态汽车模拟器": "Dynamic Vehicle Simulator",
  "静态汽车模拟器": "Static Vehicle Simulator",
  "飞行模拟器": "Flight Simulator",
  "动态座舱，\n高保真任务": "Dynamic cockpit,\nhigh-fidelity tasks",
  "6自由度，\n精准复现": "6 degrees of freedom,\nprecisely reproduced",
  "飞行动力学，\n任务级复现": "Flight dynamics,\nmission-level reproduction",
  "通过车辆动力学、运动平台与道路场景的实时闭环，复现加速、制动、转向与路面扰动。": "A real-time loop of vehicle dynamics, motion platform and road scenarios reproduces acceleration, braking, steering and road disturbances.",
  "在稳定、可控的座舱环境中开展驾驶行为、交互界面与人因实验。": "Run driving-behavior, interface and human-factors studies in a stable, controllable cockpit environment.",
  "围绕飞行阶段、操纵负荷与座舱视景，构建高保真飞行任务环境。": "Build high-fidelity flight missions around flight phases, control loads and cockpit visuals.",
  "实时闭环": "Real-time loop",
  "任务编排": "Task design",
  "任务耦合": "Mission coupling",
  "车辆动力学与运动线索同步": "Vehicle dynamics and motion cues in sync",
  "道路场景与驾驶任务可复现": "Repeatable road scenarios and driving tasks",
  "飞行动力学与航电接口集成": "Integrated flight dynamics and avionics interfaces",
  "将整车模型、运动控制与道路事件组织为可重复的驾驶实验。": "Combine vehicle models, motion control and road events into repeatable driving experiments.",
  "按实验脚本配置交通流、天气、路线与车载交互任务。": "Configure traffic, weather, routes and in-vehicle interaction tasks from experiment scripts.",
  "将飞行模型、座舱操纵、视景与实验设备统一接入研究流程。": "Bring flight models, cockpit controls, visuals and lab equipment into one research workflow.",
  "实验数据": "Experimental data",
  "车辆动力学 / 操纵响应数据": "Vehicle dynamics / control-response data",
  "视线行为 / 反应时间数据": "Gaze behavior / response-time data",
  "飞行姿态 / 操纵负荷数据": "Flight attitude / control-load data",
  "采集方向盘转角、踏板输入、车速、横纵向加速度与车辆轨迹。": "Capture steering angle, pedal inputs, speed, longitudinal and lateral acceleration, and vehicle trajectories.",
  "记录眼动、注视点、操作时序、反应时与车道保持表现。": "Record eye movements, fixation points, interaction timing, reaction time and lane-keeping performance.",
  "同步记录姿态、航迹、控制输入、仪表扫描与系统状态。": "Synchronize attitude, trajectory, control inputs, instrument scanning and system state.",
  "人因观测": "Human factors",
  "行为评估": "Behavior assessment",
  "机组人因": "Crew human factors",
  "注视分布、反应时间与工作负荷": "Gaze distribution, response time and workload",
  "驾驶策略与交互可用性": "Driving strategy and interaction usability",
  "程序执行、态势感知与工作负荷": "Procedure execution, situational awareness and workload",
  "用于评估驾驶员在复杂工况下的感知、决策与操纵表现。": "Evaluate drivers' perception, decisions and control performance in complex conditions.",
  "量化信息提示、辅助驾驶功能与界面对驾驶行为的影响。": "Quantify how prompts, driver-assistance functions and interfaces affect driving behavior.",
  "支持飞行员训练、机组协同与复杂工况下的行为分析。": "Support pilot training, crew coordination and behavior analysis in complex operating conditions.",
  "研究任务": "Research task",
  "动态道路任务与事件注入": "Dynamic road tasks and event injection",
  "可控驾驶行为与 HMI 研究": "Controlled driving behavior and HMI research",
  "从座舱程序到飞行任务验证": "From cockpit procedures to flight-mission validation",
  "支持场景触发、风险事件与多传感器同步记录。": "Support scenario triggers, risk events and synchronized multi-sensor logging.",
  "适用于用户体验、驾驶分心与智能座舱交互验证。": "For user experience, driver distraction and intelligent cockpit interaction validation.",
  "面向固定翼、旋翼与新型飞行器的研究场景定制。": "Customized research scenarios for fixed-wing, rotary-wing and emerging aircraft.",
  "查看定制交付": "View custom delivery",
  "研究方向": "Research directions",
  "航空人因": "Aviation human factors",
  "智能驾驶": "Intelligent driving",
  "驾驶行为": "Driving behavior",
  "机组协同": "Crew coordination",
  "运动控制": "Motion control",
  "两种任务世界，一套严谨方法。": "Two task worlds, one rigorous method.",
  "每个系统都从研究问题出发，配置运动线索、任务环境和数据闭环。": "Every system starts with the research question, then configures motion cues, task environments and a data loop.",
  "飞行模拟": "Flight simulation",
  "驾驶模拟": "Driving simulation",
  "从旋翼机到固定翼座舱，以多通道视景、操纵负荷与运动线索还原真实飞行任务。": "From rotorcraft to fixed-wing cockpits, reproduce real missions with multi-channel visuals, control loads and motion cues.",
  "面向智能网联、驾驶行为与人因研究，在可控实验条件中复现复杂道路场景。": "Reproduce complex road scenarios under controlled conditions for connected mobility, driving-behavior and human-factors research.",
  "讨论该方向": "Discuss this direction",
  "让系统的每一项参数，回应你的研究问题。": "Make every system parameter answer your research question.",
  "从首个任务脚本到最终的验证报告，我们将实验目标拆解为可交付的系统语言：什么运动值得被还原，什么数据必须被同步，什么边界需要由平台来承担。": "From the first mission script to the final validation report, we turn experimental objectives into a deliverable system: which motions matter, which data must be synchronized, and which boundaries the platform must own.",
  "研究目标": "Research objectives",
  "运动边界": "Motion envelope",
  "感知系统": "Sensing systems",
  "集成验证": "Integrated validation",
  "平台形态": "Platform formats",
  "选择你的研究起点。": "Choose your research starting point.",
  "紧凑型单人座舱": "Compact single-seat cockpit",
  "空间效率优先，快速进入研究。": "Space-efficient and ready for research quickly.",
  "全尺度研究舱": "Full-scale research cockpit",
  "高保真任务与专业操纵界面。": "High-fidelity tasks and professional control interfaces.",
  "联合实验平台": "Joint experimental platform",
  "面向人、车、机与环境的复杂协同。": "For complex collaboration among people, vehicles, aircraft and environments.",
  "开始协作": "Start a collaboration",
  "把你的研究目标，带到运动之中。": "Bring your research goals into motion.",
  "告诉我们研究方向、现有条件和理想实验场景，SophiLab 团队将在一个工作日内联系你。": "Tell us your research direction, current conditions and ideal study scenario. The SophiLab team will respond within one business day.",
  "联系我们 bobwu@profabx.com": "Contact us bobwu@profabx.com",
  "回到顶部": "Back to top",
};

const systems = [
  {
    number: "01",
    title: "飞行模拟",
    text: "从旋翼机到固定翼座舱，以多通道视景、操纵负荷与运动线索还原真实飞行任务。",
    image: dcsImage,
  },
  {
    number: "02",
    title: "驾驶模拟",
    text: "面向智能网联、驾驶行为与人因研究，在可控实验条件中复现复杂道路场景。",
    image: simulatorImage,
  },
];

const simulatorGroups = [
  {
    number: "01",
    title: "动态汽车模拟器",
    image: cgiDynamicSimulatorImage,
    motionTitle: "动态座舱，\n高保真任务",
    motionCopy: "通过车辆动力学、运动平台与道路场景的实时闭环，复现加速、制动、转向与路面扰动。",
    controlLabel: "实时闭环",
    controlTitle: "车辆动力学与运动线索同步",
    controlCopy: "将整车模型、运动控制与道路事件组织为可重复的驾驶实验。",
    dataLabel: "实验数据",
    dataTitle: "车辆动力学 / 操纵响应数据",
    dataCopy: "采集方向盘转角、踏板输入、车速、横纵向加速度与车辆轨迹。",
    perceptionLabel: "人因观测",
    perceptionTitle: "注视分布、反应时间与工作负荷",
    perceptionCopy: "用于评估驾驶员在复杂工况下的感知、决策与操纵表现。",
    detailTitle: "动态道路任务与事件注入",
    detailCopy: "支持场景触发、风险事件与多传感器同步记录。",
    theme: "dynamic",
    accentCard: "data",
    controlIcon: Route,
    dataIcon: Gauge,
    perceptionIcon: Activity,
  },
  {
    number: "02",
    title: "静态汽车模拟器",
    image: staticCarImage,
    motionTitle: "6自由度，\n精准复现",
    motionCopy: "在稳定、可控的座舱环境中开展驾驶行为、交互界面与人因实验。",
    controlLabel: "任务编排",
    controlTitle: "道路场景与驾驶任务可复现",
    controlCopy: "按实验脚本配置交通流、天气、路线与车载交互任务。",
    dataLabel: "实验数据",
    dataTitle: "视线行为 / 反应时间数据",
    dataCopy: "记录眼动、注视点、操作时序、反应时与车道保持表现。",
    perceptionLabel: "行为评估",
    perceptionTitle: "驾驶策略与交互可用性",
    perceptionCopy: "量化信息提示、辅助驾驶功能与界面对驾驶行为的影响。",
    detailTitle: "可控驾驶行为与 HMI 研究",
    detailCopy: "适用于用户体验、驾驶分心与智能座舱交互验证。",
    theme: "static",
    accentCard: "control",
    controlIcon: Monitor,
    dataIcon: Eye,
    perceptionIcon: SlidersHorizontal,
  },
  {
    number: "03",
    title: "飞行模拟器",
    image: flightSimulatorImage,
    motionTitle: "飞行动力学，\n任务级复现",
    motionCopy: "围绕飞行阶段、操纵负荷与座舱视景，构建高保真飞行任务环境。",
    controlLabel: "任务耦合",
    controlTitle: "飞行动力学与航电接口集成",
    controlCopy: "将飞行模型、座舱操纵、视景与实验设备统一接入研究流程。",
    dataLabel: "实验数据",
    dataTitle: "飞行姿态 / 操纵负荷数据",
    dataCopy: "同步记录姿态、航迹、控制输入、仪表扫描与系统状态。",
    perceptionLabel: "机组人因",
    perceptionTitle: "程序执行、态势感知与工作负荷",
    perceptionCopy: "支持飞行员训练、机组协同与复杂工况下的行为分析。",
    detailTitle: "从座舱程序到飞行任务验证",
    detailCopy: "面向固定翼、旋翼与新型飞行器的研究场景定制。",
    theme: "flight",
    accentCard: "perception",
    controlIcon: Radar,
    dataIcon: Plane,
    perceptionIcon: Compass,
  },
];

const process = ["研究目标", "运动边界", "感知系统", "集成验证"];
const platformChoices = [
  { title: "紧凑型单人座舱", description: "空间效率优先，快速进入研究。", image: staticAssetPath("/images/05.jpg"), position: "center" },
  { title: "全尺度研究舱", description: "高保真任务与专业操纵界面。", image: dynamicSimulatorStill, position: "center" },
  { title: "联合实验平台", description: "面向人、车、机与环境的复杂协同。", image: staticAssetPath("/images/04.jpg"), position: "center 42%" },
];

export default function LandingPage() {
  const scope = useRef<HTMLElement>(null);
  const [language, setLanguage] = useState<Language>("zh");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSystem, setActiveSystem] = useState(0);
  const [activeHeroImage, setActiveHeroImage] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rotation = window.setInterval(() => {
      setActiveHeroImage((currentImage) => (currentImage + 1) % heroImages.length);
    }, 10_000);

    return () => window.clearInterval(rotation);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  }, [language]);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const compactViewport = window.matchMedia("(max-width: 780px)").matches;
      if (reduceMotion || compactViewport) return;

      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.95,
        stagger: 0.11,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".bento-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, scale: 0.92, y: 24 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".scene-panel").forEach((panel) => {
        gsap.fromTo(
          panel,
          { opacity: 0.2, scale: 0.86 },
          {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top 82%",
              end: "bottom 42%",
              scrub: 0.6,
            },
          },
        );
      });

      gsap.fromTo(
        ".reveal-copy span",
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.035,
          ease: "none",
          scrollTrigger: {
            trigger: ".reveal-copy",
            start: "top 80%",
            end: "bottom 48%",
            scrub: true,
          },
        },
      );
    },
    { scope },
  );

  const t = (copy: string) => language === "en" ? englishCopy[copy] ?? copy : copy;
  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={scope} className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label={`SophiLab ${t("首页")}`} onClick={closeMenu}>
          <img className="brand-logo" src={profabLogo} alt="ProFab Logo" />
          <span>SophiLab</span>
        </a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label={t("主导航")}>
          <a href="#platforms" onClick={closeMenu}>{t("平台能力")}</a>
          <a href="#scenarios" onClick={closeMenu}>{t("应用场景")}</a>
          <a href="#delivery" onClick={closeMenu}>{t("定制交付")}</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>{t("联系我们")} <ArrowUpRight size={15} /></a>
        </nav>
        <button className="language-toggle" type="button" onClick={() => setLanguage((current) => current === "zh" ? "en" : "zh")} aria-label={language === "zh" ? "English" : "中文"}>
          {language === "zh" ? "EN" : "中文"}
        </button>
        <button className="menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={t(menuOpen ? "关闭菜单" : "打开菜单")}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section id="top" className="hero section-pad">
        <div key={heroImages[activeHeroImage]} className="hero-visual hero-visual-switch" style={{ backgroundImage: `url(${heroImages[activeHeroImage]})` }} aria-hidden="true" />
        <div className="hero-content">
          <p className="hero-reveal hero-intro">{t("动态汽车 · 静态汽车 · 飞行模拟 / 高校实验室解决方案")}</p>
          <h1 className="hero-reveal" aria-label={t("为科研而生的多场景模拟平台")}>{language === "zh" ? <>为科研而生的<br />多场景<span className="mobile-break"><br /></span>模拟平台</> : <>Simulation Platforms<br />Built for Research</>}</h1>
          <p className="hero-reveal hero-lede">{t("覆盖动态汽车、静态汽车与飞行模拟，构建可重复、可量化、可扩展的实验环境。")}</p>
          <div className="hero-reveal hero-actions">
            <a className="button button-light" href="#contact">{t("联系我们")} <ArrowDownRight size={18} /></a>
            <a className="button button-ghost" href="#platforms">{t("探索平台能力")} <ChevronRight size={18} /></a>
          </div>
        </div>
        <div className="hero-footer hero-reveal">
          <span>{t("面向人因工程、车辆工程、航空航天、自动化、智能驾驶")}</span>
          <span className="scroll-note">{t("向下探索")} <ArrowDownRight size={16} /></span>
        </div>
      </section>

      <section id="platforms" className="capability section-pad">
        <div className="section-heading">
          <p className="overline">{t("系统能力")}</p>
          <h2>{t("从运动控制到实验数据，每一层都为研究服务。")}</h2>
          <p>{t("按研究假设组织硬件、软件与感知系统，不以固定产品限制实验边界。")}</p>
        </div>
        <div className="simulator-groups">
          {simulatorGroups.map((simulator) => {
            const ControlIcon = simulator.controlIcon;
            const DataIcon = simulator.dataIcon;
            const PerceptionIcon = simulator.perceptionIcon;

            return (
            <section className={`simulator-group simulator-theme-${simulator.theme}`} key={simulator.title} aria-labelledby={`simulator-${simulator.number}`}>
              <div className="simulator-group-heading">
                <p>{t("模拟器")} {simulator.number}</p>
                <h3 id={`simulator-${simulator.number}`}>{t(simulator.title)}</h3>
              </div>
              <div className="bento-grid" aria-label={`${t(simulator.title)} ${t("平台能力")}`}>
                <article className="bento-card bento-motion">
                  <img className="motion-media" src={simulator.image} alt={`${t(simulator.title)} ${language === "zh" ? "平台" : "platform"}`} />
                  <div className="card-icon"><MoveUpRight size={21} /></div>
                  <div><p className="card-index">{t("平台形态")}</p><h3>{t(simulator.motionTitle).split("\n").map((line, index) => <span key={line}>{line}{index === 0 && <br />}</span>)}</h3></div>
                  <p className="card-copy">{t(simulator.motionCopy)}</p>
                </article>
                <article className={`bento-card bento-control ${simulator.accentCard === "control" ? "bento-accent" : ""}`} data-card="control">
                  <div className="card-icon"><ControlIcon size={21} /></div>
                  <div><p className="card-index">{t(simulator.controlLabel)}</p><h3>{t(simulator.controlTitle)}</h3></div>
                  <p className="card-copy">{t(simulator.controlCopy)}</p>
                </article>
                <article className={`bento-card bento-data ${simulator.accentCard === "data" ? "bento-accent" : ""}`} data-card="data">
                  <div className="card-icon"><DataIcon size={21} /></div>
                  <div><p className="card-index">{t(simulator.dataLabel)}</p><h3>{t(simulator.dataTitle)}</h3></div>
                  <p className="card-copy">{t(simulator.dataCopy)}</p>
                  <div className="data-bars" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                </article>
                <article className={`bento-card bento-visual ${simulator.accentCard === "perception" ? "bento-accent" : ""}`} data-card="perception">
                  <div className="card-icon"><PerceptionIcon size={21} /></div>
                  <div><p className="card-index">{t(simulator.perceptionLabel)}</p><h3>{t(simulator.perceptionTitle)}</h3></div>
                  <p className="card-copy">{t(simulator.perceptionCopy)}</p>
                </article>
                <article className="bento-card bento-lab">
                  <div className="lab-image" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,20,35,.98), rgba(8,20,35,.3)), url(${simulator.image})` }} aria-hidden="true" />
                  <div className="lab-copy"><p className="card-index">{t("研究任务")}</p><h3>{t(simulator.detailTitle)}</h3><p>{t(simulator.detailCopy)}</p><a href="#delivery">{t("查看定制交付")} <ArrowUpRight size={16} /></a></div>
                </article>
              </div>
            </section>
            );
          })}
        </div>
      </section>

      <div className="marquee" aria-label={t("研究方向")}>
        <div className="marquee-track"><span>{t("航空人因")}</span><span>{t("智能驾驶")}</span><span>{t("驾驶行为")}</span><span>{t("机组协同")}</span><span>{t("运动控制")}</span><span>{t("航空人因")}</span><span>{t("智能驾驶")}</span><span>{t("驾驶行为")}</span><span>{t("机组协同")}</span><span>{t("运动控制")}</span></div>
      </div>

      <section id="scenarios" className="scenario-stage section-pad">
        <div className="scenario-title">
          <p className="overline">{t("应用场景")}</p>
          <h2>{t("两种任务世界，一套严谨方法。")}</h2>
          <p>{t("每个系统都从研究问题出发，配置运动线索、任务环境和数据闭环。")}</p>
        </div>
        <div className="scene-list">
          {systems.map((system) => (
            <article className="scene-panel" key={system.title}>
              <div className="scene-image" style={{ backgroundImage: `url(${system.image})` }} aria-hidden="true" />
              <div className="scene-info">
                <span>{system.number}</span>
                <h3>{t(system.title)}</h3>
                <p>{t(system.text)}</p>
                <a href="#contact">{t("讨论该方向")} <ArrowUpRight size={17} /></a>
              </div>
              {system.title === "驾驶模拟" && <Route className="scene-watermark" size={150} strokeWidth={0.7} aria-hidden="true" />}
              {system.title === "飞行模拟" && <Plane className="scene-watermark" size={150} strokeWidth={0.7} aria-hidden="true" />}
            </article>
          ))}
        </div>
      </section>

      <section id="delivery" className="delivery section-pad">
        <div className="delivery-top">
          <div><p className="overline">{t("定制交付")}</p><h2>{t("让系统的每一项参数，回应你的研究问题。")}</h2></div>
          <p className="reveal-copy">{t("从首个任务脚本到最终的验证报告，我们将实验目标拆解为可交付的系统语言：什么运动值得被还原，什么数据必须被同步，什么边界需要由平台来承担。").split("").map((character, index) => <span key={`${character}-${index}`}>{character}</span>)}</p>
        </div>
        <div className="delivery-steps">
          {process.map((item, index) => <div className="delivery-step" key={item}><span>0{index + 1}</span><strong>{t(item)}</strong><ArrowDownRight size={19} /></div>)}
        </div>
      </section>

      <section className="system-selector section-pad">
        <div className="selector-heading"><p className="overline">{t("平台形态")}</p><h2>{t("选择你的研究起点。")}</h2></div>
        <div className="system-accordion">
          {platformChoices.map((platform, index) => (
            <button className={activeSystem === index ? "system-choice active" : "system-choice"} key={platform.title} type="button" onClick={() => setActiveSystem(index)} style={{ backgroundImage: `linear-gradient(0deg, rgba(3, 10, 19, .78), rgba(3, 10, 19, .08) 70%), url(${platform.image})`, backgroundPosition: platform.position }}>
              <span>0{index + 1}</span><strong>{t(platform.title)}</strong><em>{t(platform.description)}</em><ArrowUpRight size={22} />
            </button>
          ))}
        </div>
      </section>

      <section id="contact" className="contact section-pad">
        <p className="overline">{t("开始协作")}</p>
        <h2>{t("把你的研究目标，带到运动之中。")}</h2>
        <p>{t("告诉我们研究方向、现有条件和理想实验场景，SophiLab 团队将在一个工作日内联系你。")}</p>
        <a className="button button-light" href="mailto:bobwu@profabx.com">{t("联系我们 bobwu@profabx.com")} <ArrowUpRight size={18} /></a>
      </section>

      <footer className="footer"><div className="brand"><img className="brand-logo" src={profabLogo} alt="ProFab Logo" /><span>SophiLab</span></div><p>Motion simulation for academic research.</p><a href="#top">{t("回到顶部")} <ArrowUpRight size={15} /></a></footer>
    </main>
  );
}
