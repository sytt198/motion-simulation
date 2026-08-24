"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  Cpu,
  Crosshair,
  Gauge,
  Menu,
  MoveUpRight,
  Network,
  Plane,
  Route,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { staticAssetPath } from "../lib/static-asset-path";

gsap.registerPlugin(ScrollTrigger);

const heroImage = staticAssetPath("/images/DCS.png");
const simulatorImage = staticAssetPath("/images/sophilab-hero.png");
const motionGif = staticAssetPath("/images/simulator-loop-2x-optimized.gif");

const systems = [
  {
    number: "01",
    title: "飞行模拟",
    text: "从旋翼机到固定翼座舱，以多通道视景、操纵负荷与运动线索还原真实飞行任务。",
    image: heroImage,
  },
  {
    number: "02",
    title: "驾驶模拟",
    text: "面向智能网联、驾驶行为与人因研究，在可控实验条件中复现复杂道路场景。",
    image: simulatorImage,
  },
];

const process = ["研究目标", "运动边界", "感知系统", "集成验证"];
const platformChoices = [
  { title: "紧凑型单人座舱", description: "空间效率优先，快速进入研究。", image: staticAssetPath("/images/05.jpg"), position: "center" },
  { title: "全尺度研究舱", description: "高保真任务与专业操纵界面。", image: staticAssetPath("/images/03.jpg"), position: "center" },
  { title: "联合实验平台", description: "面向人、车、机与环境的复杂协同。", image: staticAssetPath("/images/04.jpg"), position: "center 42%" },
];

export default function LandingPage() {
  const scope = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSystem, setActiveSystem] = useState(0);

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

      ScrollTrigger.create({
        trigger: ".scenario-stage",
        start: "top 18%",
        end: "bottom 75%",
        pin: ".scenario-title",
        pinSpacing: false,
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
          <span className="brand-mark" aria-hidden="true"><Crosshair size={18} /></span>
          <span>SophiLab</span>
        </a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="主导航">
          <a href="#platforms" onClick={closeMenu}>平台能力</a>
          <a href="#scenarios" onClick={closeMenu}>应用场景</a>
          <a href="#delivery" onClick={closeMenu}>定制交付</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>预约咨询 <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? "关闭菜单" : "打开菜单"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section id="top" className="hero section-pad">
        <div className="hero-visual" style={{ backgroundImage: `url(${heroImage})` }} aria-hidden="true" />
        <div className="hero-content">
          <p className="hero-reveal hero-intro">运动模拟系统 / 高校实验室解决方案</p>
          <h1 className="hero-reveal">为科研而生的<br />沉浸式运动<span className="mobile-break"><br /></span>模拟平台</h1>
          <p className="hero-reveal hero-lede">把飞行与驾驶任务，转化为可重复、<span className="mobile-break"><br /></span>可量化、可扩展的实验环境。</p>
          <div className="hero-reveal hero-actions">
            <a className="button button-light" href="#contact">预约方案咨询 <ArrowDownRight size={18} /></a>
            <a className="button button-ghost" href="#platforms">探索平台能力 <ChevronRight size={18} /></a>
          </div>
        </div>
        <div className="hero-footer hero-reveal">
          <span>面向航空航天 · 交通运输 · 人因工程 · 智能驾驶</span>
          <span className="scroll-note">向下探索 <ArrowDownRight size={16} /></span>
        </div>
      </section>

      <section id="platforms" className="capability section-pad">
        <div className="section-heading">
          <p className="overline">系统能力</p>
          <h2>从运动控制到实验数据，<br />每一层都为研究服务。</h2>
          <p>按研究假设组织硬件、软件与感知系统，不以固定产品限制实验边界。</p>
        </div>
        <div className="bento-grid" aria-label="SophiLab 平台能力">
          <article className="bento-card bento-motion">
            <img className="motion-media" src={motionGif} alt="2-6自由度运动模拟平台演示" />
            <div className="card-icon"><MoveUpRight size={21} /></div>
            <div><p className="card-index">运动底座</p><h3>2-6自由度，<br />精准复现</h3></div>
            <p className="card-copy">行程、载荷、速度与加速度围绕具体任务模型匹配，让关键运动线索被准确感知。</p>
          </article>
          <article className="bento-card bento-control">
            <div className="card-icon"><Cpu size={21} /></div>
            <div><p className="card-index">控制架构</p><h3>开放接口，接入既有研究栈。</h3></div>
            <p className="card-copy">支持模型、场景引擎、传感器与数据采集系统的模块化集成。</p>
          </article>
          <article className="bento-card bento-data">
            <div className="card-icon"><Network size={21} /></div>
            <div><p className="card-index">同步采集</p><h3>多源数据<br />同一时轴</h3></div>
            <div className="data-bars" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          </article>
          <article className="bento-card bento-visual">
            <div className="card-icon"><Gauge size={21} /></div>
            <div><p className="card-index">真实感知</p><h3>视景、音响、操纵负荷</h3></div>
            <p className="card-copy">让研究对象感知到完整而一致的任务世界。</p>
          </article>
          <article className="bento-card bento-lab">
            <div className="lab-image" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,20,35,.98), rgba(8,20,35,.3)), url(${simulatorImage})` }} aria-hidden="true" />
            <div className="lab-copy"><p className="card-index">实验室尺度</p><h3>从单人座舱到多模态联合实验。</h3><a href="#delivery">查看定制交付 <ArrowUpRight size={16} /></a></div>
          </article>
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
        <a className="button button-light" href="mailto:hello@sophilab.cn">预约方案咨询 <ArrowUpRight size={18} /></a>
      </section>

      <footer className="footer"><div className="brand"><span className="brand-mark"><Crosshair size={18} /></span><span>SophiLab</span></div><p>Motion simulation for academic research.</p><a href="#top">回到顶部 <ArrowUpRight size={15} /></a></footer>
    </main>
  );
}
