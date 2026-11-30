import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { portfolioAssets } from "./portfolioAssets";

type Tab = "projects" | "visuals" | "motion";
type Overlay = "expanded" | "clock" | null;

const projects = [
  { name: "Splitero", detail: "Product & Branding", mark: "S", tone: "coral", action: true },
  { name: "Tria", detail: "Product Design 0-1", mark: "✣", tone: "ink" },
  { name: "Openfile", detail: "Framer templates, shown in full before you buy", mark: "◎", tone: "ink" },
  { name: "Openfile", detail: "Framer templates, shown in full before you buy", mark: "◎", tone: "ink" },
];

const artwork = [
  { name: "Clock widget", src: portfolioAssets.clock, className: "clock-art", preview: true },
  { name: "Privacy shopping bag", src: portfolioAssets.privacy, className: "privacy-art" },
  { name: "Pricing plans", src: portfolioAssets.plans, className: "plans-art" },
  { name: "Booking strip", src: portfolioAssets.booking, className: "booking-art" },
  { name: "Space landing page", src: portfolioAssets.space, className: "space-art" },
  { name: "Project progress widget", src: portfolioAssets.progress, className: "progress-art" },
  { name: "Gradient control", src: portfolioAssets.gradient, className: "gradient-art" },
  { name: "Task dashboard", src: portfolioAssets.dashboard, className: "dashboard-art" },
  { name: "Activity card", src: portfolioAssets.activity, className: "activity-art" },
];

const experience = [
  { company: "Product Designer", location: "India- Remote", role: "PRODUCT DESIGNER", dates: "Jan 2025 to Aug 2026", mark: "P", color: "pink" },
  { company: "Stealth Startup", location: "India- Remote", role: "PRODUCT DESIGNER", dates: "Jan 2025 to Aug 2026", mark: "▲", color: "grey" },
  { company: "GTCSYS Technology Partners", location: "Ahmedabad", role: "DESIGN LEAD", dates: "Jan 2025 to Aug 2026", mark: "GTC", color: "blue" },
  { company: "", location: "", role: "SR. UI/ UX DESIGNER", dates: "Jan 2025 to Aug 2026", mark: "", color: "" },
  { company: "Shiora Creative Studio", location: "Raipur", role: "SR. UI DESIGNER", dates: "Jan 2025 to Aug 2026", mark: "shio", color: "pink" },
  { company: "Edit Ant", location: "Raipur", role: "UI DESIGNER", dates: "Jan 2025 to Aug 2026", mark: "ea", color: "grey" },
  { company: "Film Studio", location: "Raipur", role: "VISUAL & MOTION DESIGNER", dates: "Jan 2025 to Aug 2026", mark: "▧", color: "grey" },
];

function ActionButton({ children, onClick, dark = false }: { children: ReactNode; onClick?: () => void; dark?: boolean }) {
  return <button className={`action-button ${dark ? "action-button-dark" : ""}`} onClick={onClick}>{children}</button>;
}

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Rohit home">ROHIT</a>
      <a className="resume-link" href="mailto:rohitpatelhq@gmail.com?subject=Resume%20request">RESUME <span aria-hidden="true">↗</span></a>
    </header>
  );
}

function ProjectList({ onOpenCase }: { onOpenCase: () => void }) {
  return <div className="project-list">
    {projects.map((project, index) => {
      const content = <>
        <span className={`project-symbol ${project.tone}`}>{project.mark}</span>
        <span className="project-copy"><span className="project-title">{project.name}</span><small>{project.detail}</small></span>
        <span className="project-arrow" aria-hidden="true">↗</span>
      </>;
      return project.action
        ? <button className="project-row" key={`${project.name}-${index}`} onClick={onOpenCase}>{content}</button>
        : <div className="project-row project-row-static" key={`${project.name}-${index}`}>{content}</div>;
    })}
  </div>;
}

function Experience() {
  return <section className="experience-section">
    <h2 className="section-label">EXPERIENCE</h2>
    <div className="experience-list">
      {experience.map((item, index) => <div className={`experience-row ${item.company ? "" : "role-continuation"}`} key={index}>
        <span className={`company-mark ${item.color}`}>{item.mark}</span>
        <span className="company-details">{item.company && <span>{item.company}</span>}{item.location && <small>{item.location}</small>}</span>
        <span className="role-details"><span>{item.role}</span><small>{item.dates}</small></span>
      </div>)}
    </div>
  </section>;
}

function SocialIcon({ type }: { type: "linkedin" | "dribbble" | "instagram" | "github" }) {
  if (type === "linkedin") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 8.5H2.4V21h2.8V8.5ZM3.8 6.8a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4ZM21.6 13.8c0-3.7-2-5.4-4.7-5.4a4.1 4.1 0 0 0-3.7 2V8.5h-2.8V21h2.8v-6.2c0-1.6.3-3.2 2.4-3.2s2.1 1.9 2.1 3.3V21h2.9v-7.2Z"/></svg>;
  if (type === "dribbble") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M7 4.3c4.7 5.2 7.3 10.1 8.8 15.1M3.3 9.2c5.6.3 11.4-1.2 15.3-4M5.4 18.9c3.1-4.1 8.5-6.2 15-5.2" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>;
  if (type === "instagram") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.8" cy="6.5" r="1.2"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 19.5c-4.2 1.3-4.2-2.1-5.9-2.5m11.8 5v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.3 4.3 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.8 11.8 0 0 0-6.2 0C5.7 3.7 4.7 4 4.7 4a4.3 4.3 0 0 0-.1 3.3 4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.8 5.7 5.5 6a2.8 2.8 0 0 0-.8 2.2V22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function Footer() {
  const socials: Array<{ label: string; type: "linkedin" | "dribbble" | "instagram" | "github"; href: string }> = [
    { label: "LinkedIn", type: "linkedin", href: "https://www.linkedin.com/" },
    { label: "Dribbble", type: "dribbble", href: "https://dribbble.com/" },
    { label: "Instagram", type: "instagram", href: "https://www.instagram.com/" },
    { label: "GitHub", type: "github", href: "https://github.com/" },
  ];
  return <footer className="site-footer">
    <h2 className="section-label">ELSEWHERE</h2>
    <div className="footer-main">
      <nav className="social-links" aria-label="Social links">{socials.map(s => <a key={s.type} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}><SocialIcon type={s.type}/></a>)}</nav>
      <div className="contact-card">
        <strong>Lets<br/>connect</strong>
        <small>email</small><a href="mailto:rohitpatelhq@gmail.com">rohitpatelhq@gmail.com</a>
        <small>contact</small><a href="tel:8457899552">8457899552</a>
      </div>
    </div>
    <div className="footer-credits"><span>© 2026 Rohit. All rights reserved.</span><span>Made with care in Figma</span></div>
  </footer>;
}

function Gallery({ mode, onClock, onExpand }: { mode: "visuals" | "motion"; onClock: () => void; onExpand: () => void }) {
  return <section className={`gallery-section gallery-${mode}`} aria-label={mode === "visuals" ? "Visual work" : "Motion work"}>
    <div className="gallery-grid">
      {artwork.map((item, index) => <button className={`artwork-card ${item.className}`} key={item.name} onClick={item.preview ? onClock : undefined} aria-label={item.name}>
        <img src={item.src} alt={item.name} loading={index > 3 ? "lazy" : "eager"}/>
      </button>)}
    </div>
    <ActionButton dark onClick={onExpand}>EXPAND <span aria-hidden="true">⛶</span></ActionButton>
  </section>;
}

function GalleryOverlay({ mode, onClose, onClock }: { mode: "visuals" | "motion"; onClose: () => void; onClock: () => void }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    drag.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setOffset({ x: drag.current.ox + event.clientX - drag.current.x, y: drag.current.oy + event.clientY - drag.current.y });
  };
  return <div className={`gallery-overlay gallery-${mode}`} role="dialog" aria-modal="true" aria-label="Expanded portfolio gallery">
    <div className="gallery-overlay-header"><span>DRAG TO EXPLORE MORE</span><ActionButton dark onClick={onClose}>COLLAPSE <span aria-hidden="true">↘</span></ActionButton></div>
    <div className="expanded-gallery-viewport" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
      <div className="expanded-gallery-grid" style={{ transform: `translate3d(${offset.x}px,${offset.y}px,0)` }}>
        {artwork.map(item => <button key={item.name} className="expanded-artwork" onClick={item.preview ? onClock : undefined} aria-label={item.name}><img src={item.src} alt={item.name}/></button>)}
      </div>
    </div>
  </div>;
}

function ClockPreview({ onClose }: { onClose: () => void }) {
  return <div className="clock-overlay" role="dialog" aria-modal="true" aria-label="Clock widget preview" onClick={onClose}>
    <button className="clock-close" onClick={onClose} aria-label="Close preview">×</button>
    <img src={portfolioAssets.clock} alt="Clock widget with a digital time display and daily task checklist" onClick={event => event.stopPropagation()}/>
  </div>;
}

function Home({ onOpenCase }: { onOpenCase: () => void }) {
  const [tab, setTab] = useState<Tab>("projects");
  const [overlay, setOverlay] = useState<Overlay>(null);
  return <main className="home-page" id="top">
    <div className="content-column">
      <Header/>
      <p className="intro-copy">I’m a designer who builds calm, considered interfaces. Based in Seattle. Making things on the web.</p>
      <section className="portfolio-section">
        <nav className="portfolio-tabs" aria-label="Portfolio categories">
          {(["projects", "visuals", "motion"] as Tab[]).map(value => <button key={value} className={tab === value ? "portfolio-tab active" : "portfolio-tab"} onClick={() => setTab(value)}>{value}</button>)}
        </nav>
        {tab === "projects" ? <ProjectList onOpenCase={onOpenCase}/> : <Gallery mode={tab} onClock={() => setOverlay("clock")} onExpand={() => setOverlay("expanded")}/>}
      </section>
      <Experience/>
      <Footer/>
    </div>
    {overlay === "expanded" && <GalleryOverlay mode={tab === "projects" ? "visuals" : tab} onClose={() => setOverlay(null)} onClock={() => setOverlay("clock")}/>}
    {overlay === "clock" && <ClockPreview onClose={() => setOverlay(null)}/>}
  </main>;
}

const conclusion = [
  ["Innovative Transformation", "Successfully evolved a basic wireframe into a visually captivating real estate website, showcasing design innovation."],
  ["Exceeding Expectations", "Surpassed client expectations, setting a new standard for UI excellence in the real estate sector."],
  ["Harmonious Brand Alignment", "Meticulously integrated design with the client's brand identity for a cohesive online presence."],
  ["User-Centric Enhancement", "Prioritized user experience, ensuring seamless navigation and positive interaction for visitors."],
  ["Visual Evolution", "Illustrated a remarkable visual evolution from initial wireframe to the final product."],
  ["Aesthetic Professionalism", "Balanced creativity and professionalism through strategic use of color, illustrations, and layout."],
  ["Setting New Standards", "Established a fresh benchmark for UI excellence, reflecting our commitment to design innovation."],
  ["Testament to Commitment", "This case study stands as a testament to our commitment to innovation, client satisfaction, and overcoming design challenges."],
];

function CaseStudy({ onBack }: { onBack: () => void }) {
  return <main className="case-page">
    <div className="case-content">
      <button className="back-link" onClick={onBack}>← PROJECTS</button>
      <div className="case-title-block">
        <div className="case-project-mark">S</div>
        <h1>Splitero</h1>
        <p>Product and Branding</p>
        <a className="visit-site" href="https://splitero.com/" target="_blank" rel="noreferrer">VISIT SITE ↗</a>
      </div>
      <section className="case-section intro-case">
        <h2 className="section-label">INTRODUCTION</h2>
        <p>Embark on a visual journey as we delve into the metamorphosis of a rudimentary LoFi wireframe into a visually enchanting real estate website. Tasked with the challenge of breathing life into the client’s initial concept, our design journey unfolds with a focus on color schemes, illustrations, and an overall aesthetic overhaul.</p>
        <div className="case-brand-pair"><img className="case-brand-image" src={portfolioAssets.caseBrand} alt="Splitero house imagery from the brand exploration"/><div className="case-wordmark-card"><span>Splitero</span><small>BRAND IDENTITY / 2022</small></div></div>
      </section>
      <section className="case-section objective-case">
        <h2 className="section-label">OBJECTIVE</h2>
        <p>Our mission was clear - elevate the client’s vision by infusing creativity, personality, and user-centric design into the initial wireframe, creating a digital space that not only meets functional requirements but also captivates the audience.</p>
        <div className="case-site-preview" aria-label="A visual mockup of the Splitero website interface"><div className="mock-browser"><div className="mock-browser-bar"><i/><i/><i/><span>splitero.com</span></div><div className="mock-nav"><b>Splitero</b><span>How it works</span><span>About us</span><span>FAQ</span><button>Get cash estimate</button></div><div className="mock-hero"><div><small>HOME EQUITY INVESTMENT</small><strong>Make your home<br/>work for you.</strong><p>Access your home equity without monthly payments.</p><button>Get cash estimate ↗</button></div><div className="mock-house"><img src={portfolioAssets.caseBrand} alt="Home photography used in the Splitero concept"/></div></div><div className="mock-benefits"><span>Quick cash</span><span>No monthly payments</span><span>Keep your home</span></div></div><div className="mock-side-card"><small>HOW IT WORKS</small><b>We partner with you for the life of your homeownership.</b><span>01&nbsp; Apply online</span><span>02&nbsp; Review your offer</span><span>03&nbsp; Receive funding</span></div></div>
      </section>
      <section className="case-section conclusion-case">
        <h2 className="section-label">CONCLUSION</h2>
        <div className="conclusion-copy">{conclusion.map(([heading, body]) => <p key={heading}><strong>{heading}:</strong> {body}</p>)}</div>
      </section>
      <section className="more-projects">
        <h2 className="section-label">MORE PROJECTS</h2>
        {["Tria", "Tria", "Tria"].map((name, index) => <div className="more-project-row" key={index}><span className="project-symbol ink">✣</span><span><b>{name}</b><small>Product Design 0-1</small></span><span className="project-arrow">↗</span></div>)}
      </section>
      <Footer/>
    </div>
  </main>;
}

export default function App() {
  const [view, setView] = useState<"home" | "case">("home");
  const back = () => { setView("home"); window.scrollTo({ top: 0, behavior: "auto" }); };
  return view === "case" ? <CaseStudy onBack={back}/> : <Home onOpenCase={() => { setView("case"); window.scrollTo({ top: 0, behavior: "instant" }); }}/>;
}
