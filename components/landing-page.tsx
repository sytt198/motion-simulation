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

  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={scope} className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="SophiLab 首页" onClick={closeMenu}>
          <img className="brand-logo" src={profabLogo} alt="ProFab Logo" />
          <span>SophiLab</span>
        </a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="主导航">
          <a href="#platforms" onClick={closeMenu}>平台能力</a>
          <a href="#scenarios" onClick={closeMenu}>应用场景</a>
          <a href="#delivery" onClick={closeMenu}>定制交付</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>联系我们 <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? "关闭菜单" : "打开菜单"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section id="top" className="hero section-pad">
        <div key={heroImages[activeHeroImage]} className="hero-visual hero-visual-switch" style={{ backgroundImage: `url(${heroImages[activeHeroImage]})` }} aria-hidden="true" />
        <div className="hero-content">
          <p className="hero-reveal hero-intro">动态汽车 · 静态汽车 · 飞行模拟 / 高校实验室解决方案</p>
          <h1 className="hero-reveal">为科研而生的<br />多场景<span className="mobile-break"><br /></span>模拟平台</h1>
          <p className="hero-reveal hero-lede">覆盖动态汽车、静态汽车与飞行模拟，构建可重复、<span className="mobile-break"><br /></span>可量化、可扩展的实验环境。</p>
          <div className="hero-reveal hero-actions">
            <a className="button button-light" href="#contact">联系我们 <ArrowDownRight size={18} /></a>
            <a className="button button-ghost" href="#platforms">探索平台能力 <ChevronRight size={18} /></a>
          </div>
        </div>
        <div className="hero-footer hero-reveal">
          <span>面向人因工程、车辆工程、航空航天、自动化、智能驾驶</span>
          <span className="scroll-note">向下探索 <ArrowDownRight size={16} /></span>
        </div>
      </section>

      <section id="platforms" className="capability section-pad">
        <div className="section-heading">
          <p className="overline">系统能力</p>
          <h2>从运动控制到实验数据，<br />每一层都为研究服务。</h2>
          <p>按研究假设组织硬件、软件与感知系统，不以固定产品限制实验边界。</p>
        </div>
        <div className="simulator-groups">
          {simulatorGroups.map((simulator) => {
            const ControlIcon = simulator.controlIcon;
            const DataIcon = simulator.dataIcon;
            const PerceptionIcon = simulator.perceptionIcon;

            return (
            <section className={`simulator-group simulator-theme-${simulator.theme}`} key={simulator.title} aria-labelledby={`simulator-${simulator.number}`}>
              <div className="simulator-group-heading">
                <p>模拟器 {simulator.number}</p>
                <h3 id={`simulator-${simulator.number}`}>{simulator.title}</h3>
              </div>
              <div className="bento-grid" aria-label={`${simulator.title} 平台能力`}>
                <article className="bento-card bento-motion">
                  <img className="motion-media" src={simulator.image} alt={`${simulator.title} 平台`} />
                  <div className="card-icon"><MoveUpRight size={21} /></div>
                  <div><p className="card-index">平台形态</p><h3>{simulator.motionTitle.split("\n").map((line, index) => <span key={line}>{line}{index === 0 && <br />}</span>)}</h3></div>
                  <p className="card-copy">{simulator.motionCopy}</p>
                </article>
                <article className={`bento-card bento-control ${simulator.accentCard === "control" ? "bento-accent" : ""}`} data-card="control">
                  <div className="card-icon"><ControlIcon size={21} /></div>
                  <div><p className="card-index">{simulator.controlLabel}</p><h3>{simulator.controlTitle}</h3></div>
                  <p className="card-copy">{simulator.controlCopy}</p>
                </article>
                <article className={`bento-card bento-data ${simulator.accentCard === "data" ? "bento-accent" : ""}`} data-card="data">
                  <div className="card-icon"><DataIcon size={21} /></div>
                  <div><p className="card-index">{simulator.dataLabel}</p><h3>{simulator.dataTitle}</h3></div>
                  <p className="card-copy">{simulator.dataCopy}</p>
                  <div className="data-bars" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                </article>
                <article className={`bento-card bento-visual ${simulator.accentCard === "perception" ? "bento-accent" : ""}`} data-card="perception">
                  <div className="card-icon"><PerceptionIcon size={21} /></div>
                  <div><p className="card-index">{simulator.perceptionLabel}</p><h3>{simulator.perceptionTitle}</h3></div>
                  <p className="card-copy">{simulator.perceptionCopy}</p>
                </article>
                <article className="bento-card bento-lab">
                  <div className="lab-image" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,20,35,.98), rgba(8,20,35,.3)), url(${simulator.image})` }} aria-hidden="true" />
                  <div className="lab-copy"><p className="card-index">研究任务</p><h3>{simulator.detailTitle}</h3><p>{simulator.detailCopy}</p><a href="#delivery">查看定制交付 <ArrowUpRight size={16} /></a></div>
                </article>
              </div>
            </section>
            );
          })}
        </div>
      </section>

      <div className="marquee" aria-label="研究方向">
        <div className="marquee-track"><span>航空人因</span><span>智能驾驶</span><span>驾驶行为</span><span>机组协同</span><span>运动控制</span><span>航空人因</span><span>智能驾驶</span><span>驾驶行为</span><span>机组协同</span><span>运动控制</span></div>
      </div>

      <section id="scenarios" className="scenario-stage section-pad">
        <div className="scenario-title">
          <p className="overline">应用场景</p>
          <h2>两种任务世界，<br />一套严谨方法。</h2>
          <p>每个系统都从研究问题出发，配置运动线索、任务环境和数据闭环。</p>
        </div>
        <div className="scene-list">
          {systems.map((system) => (
            <article className="scene-panel" key={system.title}>
              <div className="scene-image" style={{ backgroundImage: `url(${system.image})` }} aria-hidden="true" />
              <div className="scene-info">
                <span>{system.number}</span>
                <h3>{system.title}</h3>
                <p>{system.text}</p>
                <a href="#contact">讨论该方向 <ArrowUpRight size={17} /></a>
              </div>
              {system.title === "驾驶模拟" && <Route className="scene-watermark" size={150} strokeWidth={0.7} aria-hidden="true" />}
              {system.title === "飞行模拟" && <Plane className="scene-watermark" size={150} strokeWidth={0.7} aria-hidden="true" />}
            </article>
          ))}
        </div>
      </section>

      <section id="delivery" className="delivery section-pad">
        <div className="delivery-top">
          <div><p className="overline">定制交付</p><h2>让系统的每一项参数，<br />回应你的研究问题。</h2></div>
          <p className="reveal-copy">{"从首个任务脚本到最终的验证报告，我们将实验目标拆解为可交付的系统语言：什么运动值得被还原，什么数据必须被同步，什么边界需要由平台来承担。".split("").map((character, index) => <span key={`${character}-${index}`}>{character}</span>)}</p>
        </div>
        <div className="delivery-steps">
          {process.map((item, index) => <div className="delivery-step" key={item}><span>0{index + 1}</span><strong>{item}</strong><ArrowDownRight size={19} /></div>)}
        </div>
      </section>

      <section className="system-selector section-pad">
        <div className="selector-heading"><p className="overline">平台形态</p><h2>选择你的研究起点。</h2></div>
        <div className="system-accordion">
          {platformChoices.map((platform, index) => (
            <button className={activeSystem === index ? "system-choice active" : "system-choice"} key={platform.title} type="button" onClick={() => setActiveSystem(index)} style={{ backgroundImage: `linear-gradient(0deg, rgba(3, 10, 19, .78), rgba(3, 10, 19, .08) 70%), url(${platform.image})`, backgroundPosition: platform.position }}>
              <span>0{index + 1}</span><strong>{platform.title}</strong><em>{platform.description}</em><ArrowUpRight size={22} />
            </button>
          ))}
        </div>
      </section>

      <section id="contact" className="contact section-pad">
        <p className="overline">开始协作</p>
        <h2>把你的研究目标，<br />带到运动之中。</h2>
        <p>告诉我们研究方向、现有条件和理想实验场景，SophiLab 团队将在一个工作日内联系你。</p>
        <a className="button button-light" href="mailto:bobwu@profabx.com">联系我们 bobwu@profabx.com <ArrowUpRight size={18} /></a>
      </section>

      <footer className="footer"><div className="brand"><img className="brand-logo" src={profabLogo} alt="ProFab Logo" /><span>SophiLab</span></div><p>Motion simulation for academic research.</p><a href="#top">回到顶部 <ArrowUpRight size={15} /></a></footer>
    </main>
  );
}
