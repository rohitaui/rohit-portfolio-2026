import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { portfolioAssets } from "./portfolioAssets";

type Tab = "projects" | "visuals" | "motion";
type Overlay = "expanded" | null;
type SelectedMedia = { src: string; alt: string } | null;
const isVideoSource = (src: string) => /\.(mp4|webm|ogg)(?:[?#]|$)/i.test(src);

const projects = [
  { name: "Splitero", detail: "Product & Branding", mark: "S", tone: "coral", asset: "/assets/home/splitero-mark.png", action: true },
  { name: "Tria", detail: "Product Design 0-1", mark: "✣", tone: "ink", asset: "/assets/home/tria-mark.png" },
  ...Array.from({ length: 6 }, () => ({ name: "Openfile", detail: "Framer templates, shown in full before you buy", mark: "◎", tone: "ink", asset: "/assets/home/openfile-mark.png" })),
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
  { company: "Product Designer", location: "India- Remote", role: "PRODUCT DESIGNER", dates: "Jan 2025 to Aug 2026", asset: "/assets/home/product-designer-mark.png", markClass: "product-mark" },
  { company: "Stealth Startup", location: "India- Remote", role: "PRODUCT DESIGNER", dates: "Jan 2025 to Aug 2026", asset: "/assets/home/stealth-startup-mark.png", markClass: "stealth-mark" },
  { company: "GTCSYS Technology Partners", location: "Ahmedabad", role: "DESIGN LEAD", dates: "Jan 2025 to Aug 2026", asset: "/assets/home/gtcsys-mark.png", markClass: "gtcsys-mark" },
  { company: "", location: "", role: "SR. UI/ UX DESIGNER", dates: "Jan 2025 to Aug 2026" },
  { company: "Shiora Creative Studio", location: "Raipur", role: "SR. UI DESIGNER", dates: "Jan 2025 to Aug 2026", asset: "/assets/home/shiora-mark.png", markClass: "shiora-mark" },
  { company: "Edit Ant", location: "Raipur", role: "UI DESIGNER", dates: "Jan 2025 to Aug 2026", asset: "/assets/home/edit-ant-mark.png", markClass: "edit-ant-mark" },
  { company: "Film Studio", location: "Raipur", role: "VISUAL & MOTION DESIGNER", dates: "Jan 2025 to Aug 2026", asset: "/assets/home/film-studio-mark.png", markClass: "film-studio-mark" },
];

function ActionButton({ children, onClick, dark = false }: { children: ReactNode; onClick?: () => void; dark?: boolean }) {
  return <button className={`action-button ${dark ? "action-button-dark" : ""}`} onClick={onClick}>{children}</button>;
}

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Rohit home">ROHIT</a>
      <a className="resume-link" href="mailto:rohitpatelhq@gmail.com?subject=Resume%20request">RESUME <img className="resume-icon" src="/assets/home/resume-icon.png" alt="" /></a>
    </header>
  );
}

function ProjectList({ onOpenCase }: { onOpenCase: () => void }) {
  const [expanded, setExpanded] = useState(false);
  return <div className={expanded ? "project-list project-list-expanded" : "project-list"}>
    {projects.map((project, index) => {
      const content = <>
        <span className={`project-symbol ${project.tone}`}><img src={project.asset} alt="" /></span>
        <span className="project-copy"><span className="project-title">{project.name}</span><small>{project.detail}</small></span>
        <span className="project-arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12.9 21L10.05 13.95L3 11.1V9.7L21 3L14.3 21H12.9Z" fill="#1C1B1F"/></svg></span>
      </>;
      return project.action
        ? <button className="project-row" key={`${project.name}-${index}`} onClick={onOpenCase}>{content}</button>
        : <div className="project-row project-row-static" key={`${project.name}-${index}`}>{content}</div>;
    })}
    {!expanded && <div className="project-list-fade" aria-hidden="true"/>}
    <button className="project-list-more" onClick={() => setExpanded(value => !value)}>
      {expanded ? "SHOW LESS" : "EXPLORE MORE"} <span aria-hidden="true">↗</span>
    </button>
  </div>;
}

function Experience() {
  return <section className="experience-section">
    <h2 className="section-label">EXPERIENCE</h2>
    <div className="experience-list">
      {experience.map((item, index) => <div className={`experience-row ${item.company ? "" : "role-continuation"}`} key={index}>
        <span className={`company-mark ${item.markClass ?? ""}`}>{item.asset && <img src={item.asset} alt="" />}</span>
        <span className="company-details">{item.company && <span>{item.company}</span>}{item.location && <small>{item.location}</small>}</span>
        <span className="role-details"><span>{item.role}</span><small>{item.dates}</small></span>
      </div>)}
    </div>
  </section>;
}

function SocialIcon({ type }: { type: "linkedin" | "dribbble" | "instagram" | "github" }) {
  return <img src={"/assets/home/" + type + "-icon.png"} alt="" aria-hidden="true" />;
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
        <img className="connect-sticker" src="/assets/home/connect-sticker.png" alt="Let’s connect" />
        <div className="contact-field"><small>email</small><a href="mailto:rohitpatelhq@gmail.com">rohitpatelhq@gmail.com</a></div>
        <div className="contact-field"><small>contact</small><a href="tel:8457899552">8457899552</a></div>
        <span className="contact-scallops" aria-hidden="true" />
      </div>
    </div>
    <div className="footer-credits"><span>© 2026 Rohit. All rights reserved.</span><span>Made with care in Figma</span></div>
  </footer>;
}

function Gallery({ mode, onOpenMedia, onExpand }: { mode: "visuals" | "motion"; onOpenMedia: (media: { src: string; alt: string }) => void; onExpand: () => void }) {
  return <section className={`gallery-section gallery-${mode}`} aria-label={mode === "visuals" ? "Visual work" : "Motion work"}>
    <div className="gallery-grid">
      {artwork.map((item, index) => <button className={`artwork-card ${item.className}`} key={item.name} onClick={() => onOpenMedia({ src: item.src, alt: item.name })} aria-label={`Open ${item.name}`}>
        {isVideoSource(item.src) ? <video src={item.src} muted playsInline preload="metadata"/> : <img src={item.src} alt={item.name} loading={index > 3 ? "lazy" : "eager"}/>}
      </button>)}
    </div>
    <ActionButton dark onClick={onExpand}>EXPAND <span aria-hidden="true">⛶</span></ActionButton>
  </section>;
}

function GalleryOverlay({ mode, onClose, onOpenMedia }: { mode: "visuals" | "motion"; onClose: () => void; onOpenMedia: (media: { src: string; alt: string }) => void }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  useEffect(() => {
    const updateScale = () => setScale(Math.min(window.innerWidth / 2560, window.innerHeight / 1351));
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (document.querySelector(".media-lightbox")) return;
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    drag.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setOffset({ x: drag.current.ox + event.clientX - drag.current.x, y: drag.current.oy + event.clientY - drag.current.y });
  };
  const artwork = [
    { name: "Clock widget", src: portfolioAssets.clock, className: "expanded-clock", left: 59.34, top: 60.62, width: 434.551, height: 434.551, preview: true },
    { name: "Task dashboard", src: portfolioAssets.dashboard, className: "expanded-dashboard", left: 619.54, top: 82.58, width: 513.601, height: 513.601 },
    { name: "Project progress widget", src: portfolioAssets.progress, className: "expanded-progress", left: 1346.88, top: 100, width: 523.503, height: 523.503 },
    { name: "Booking strip", src: portfolioAssets.booking, className: "expanded-booking", left: 2018.22, top: 215.32, width: 650.461, height: 308.742, crop: true },
    { name: "Pricing plans", src: portfolioAssets.plans, className: "expanded-plans", left: 41.84, top: 641.08, width: 628.319, height: 628.319 },
    { name: "Space landing page", src: portfolioAssets.space, className: "expanded-space", left: 927.9, top: 666.82, width: 630.28, height: 630.28 },
    { name: "Privacy shopping bag", src: portfolioAssets.privacy, className: "expanded-privacy", left: 1854.94, top: 676.48, width: 696.164, height: 696.164 },
    { name: "Activity card", src: portfolioAssets.activity, className: "expanded-activity", left: 546.24, top: 1317.51, width: 390.269, height: 390.269 },
  ];

  return <div className="gallery-overlay gallery-expanded" role="dialog" aria-modal="true" aria-label="Expanded portfolio gallery">
    <div className="expanded-gallery-stage" style={{ transform: `translate(-50%,-50%) translate(${offset.x}px,${offset.y}px) scale(${scale})` }}>

      {artwork.map(item => <div
        key={item.name}
        className={`expanded-gallery-artwork ${item.className}`}
        style={{ left: item.left, top: item.top, width: item.width, height: item.height }}
      >
        <button className="expanded-gallery-artwork-button" onClick={() => onOpenMedia({ src: item.src, alt: item.name })} aria-label={`View ${item.name}`}>{isVideoSource(item.src) ? <video src={item.src} muted playsInline preload="metadata" draggable={false}/> : <img src={item.src} alt={item.name} draggable={false}/>}</button>
      </div>)}
    </div>
    <div className="expanded-gallery-toolbar">
      <div className="expanded-gallery-hint">
        <span>DRAG TO EXPLORE MORE</span>
        <img src="/assets/expanded-gallery/trackpad-input.svg" alt="" />
      </div>
      <button className="expanded-gallery-collapse" onClick={onClose}>
        <span>COLLAPSE</span>
        <img src="/assets/expanded-gallery/fullscreen-exit.svg" alt="" />
      </button>
    </div>
    <div className="expanded-gallery-drag-layer" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}/>
  </div>;
}

function MediaLightbox({ media, onClose }: { media: { src: string; alt: string }; onClose: () => void }) {
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const isVideo = /\.(mp4|webm|ogg)(?:[?#]|$)/i.test(media.src);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); onClose(); }
      if (event.key === "+" || event.key === "=") setZoom(value => Math.min(4, value + .25));
      if (event.key === "-") setZoom(value => Math.max(1, value - .25));
      if (event.key === "0") { setZoom(1); setPosition({ x: 0, y: 0 }); }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  const changeZoom = (amount: number) => setZoom(value => {
    const next = Math.min(4, Math.max(1, value + amount));
    if (next === 1) setPosition({ x: 0, y: 0 });
    return next;
  });
  const resetZoom = () => { setZoom(1); setPosition({ x: 0, y: 0 }); };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1 || isVideo || (event.target as HTMLElement).closest("button")) return;
    drag.current = { x: event.clientX, y: event.clientY, ox: position.x, oy: position.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setPosition({ x: drag.current.ox + event.clientX - drag.current.x, y: drag.current.oy + event.clientY - drag.current.y });
  };
  const onWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    changeZoom(event.deltaY < 0 ? .2 : -.2);
  };
  const mediaTransform = { transform: "translate(" + position.x + "px," + position.y + "px) scale(" + zoom + ")" };

  return <div className="media-lightbox" role="dialog" aria-modal="true" aria-label={media.alt} onClick={onClose}>
    <button className="media-lightbox-close" onClick={onClose} aria-label="Close media viewer">
      <img src="/assets/expanded-gallery/close-preview.svg" alt="" />
    </button>
    <div className="media-lightbox-stage" onClick={event => event.stopPropagation()} onWheel={onWheel} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
      {isVideo
        ? <video src={media.src} controls autoPlay playsInline style={mediaTransform}/>
        : <img src={media.src} alt={media.alt} draggable={false} style={mediaTransform}/>}
    </div>
    <div className="media-lightbox-controls" onClick={event => event.stopPropagation()}>
      <button onClick={() => changeZoom(-.25)} aria-label="Zoom out" disabled={zoom <= 1}>−</button>
      <span>{Math.round(zoom * 100)}%</span>
      <button onClick={() => changeZoom(.25)} aria-label="Zoom in" disabled={zoom >= 4}>+</button>
      <button onClick={resetZoom} aria-label="Reset zoom">RESET</button>
    </div>
    <span className="media-lightbox-caption">{media.alt}</span>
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
  const [selectedMedia, setSelectedMedia] = useState<SelectedMedia>(null);
  return <main className="home-page" id="top">
    <div className="content-column">
      <Header/>
      <p className="intro-copy">I’m a designer who builds calm, considered interfaces. Based in Seattle. Making things on the web.</p>
      <section className="portfolio-section">
        <nav className="portfolio-tabs" aria-label="Portfolio categories">
          {(["projects", "visuals", "motion"] as Tab[]).map(value => <button key={value} className={tab === value ? "portfolio-tab active" : "portfolio-tab"} onClick={() => setTab(value)}>{value}</button>)}
        </nav>
        {tab === "projects" ? <ProjectList onOpenCase={onOpenCase}/> : <Gallery mode={tab} onOpenMedia={setSelectedMedia} onExpand={() => setOverlay("expanded")}/>}
      </section>
      <Experience/>
      <Footer/>
    </div>
    {overlay === "expanded" && <GalleryOverlay mode={tab === "projects" ? "visuals" : tab} onClose={() => setOverlay(null)} onOpenMedia={setSelectedMedia}/>}
    {selectedMedia && <MediaLightbox media={selectedMedia} onClose={() => setSelectedMedia(null)}/>}
  </main>;
}

const conclusion = [
  ["nnovative Transformation", "Successfully evolved a basic wireframe into a visually captivating real estate website, showcasing design innovation."],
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
        <img className="case-website-image" src={portfolioAssets.caseWebsite} alt="Splitero website design screens and responsive page layouts"/>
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
