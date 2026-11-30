import { useState } from "react";

const A = "/assets";

type Tab = "projects" | "visuals" | "motion";

const projectRows = [
  { name: "Splitero", description: "Product & Branding", image: "9cff1.svg", linked: true },
  { name: "Tria", description: "Product Design 0- 1", image: "81d81.svg", dark: true },
  {
    name: "Openfile",
    description: "Framer templates, shown in full before you buy",
    image: "e03da.png",
    dark: true,
  },
  {
    name: "Openfile",
    description: "Framer templates, shown in full before you buy",
    image: "e03da.png",
    dark: true,
  },
];

const experience = [
  {
    company: "Product Designer",
    place: "India- Remote",
    role: "Product Designer",
    date: "Jan 2025 to Aug 2026",
    image: "2248c.png",
  },
  {
    company: "Stealth Startup",
    place: "India- Remote",
    role: "Product Designer",
    date: "Jan 2025 to Aug 2026",
    image: "0ac05.svg",
  },
  {
    company: "GTCSYS Technology Partners",
    place: "Ahmedabad",
    role: "Design Lead",
    date: "Jan 2025 to Aug 2026",
    image: "8b2da.svg",
  },
  {
    company: "GTCSYS Technology Partners",
    place: "Ahmedabad",
    role: "Sr. UI/ UX Designer",
    date: "Jan 2025 to Aug 2026",
    image: null,
    continuation: true,
  },
  {
    company: "Shiora Creative Studio",
    place: "Raipur",
    role: "Sr. UI Designer",
    date: "Jan 2025 to Aug 2026",
    image: "70919.png",
  },
  {
    company: "Edit Ant",
    place: "Raipur",
    role: "UI Designer",
    date: "Jan 2025 to Aug 2026",
    image: "68262.svg",
  },
  {
    company: "Film Studio",
    place: "Raipur",
    role: "Visual & Motion Designer",
    date: "Jan 2025 to Aug 2026",
    image: "b5305.png",
  },
];

const visuals = ["ace5a.png", "0eb4c.png", "e8c2b.png", "70919.png"];

function ArrowIcon() {
  return <img aria-hidden="true" className="arrow-icon" src={`${A}/e8cc8.svg`} />;
}

function ProjectList() {
  return (
    <div className="project-list">
      {projectRows.map((project, index) => {
        const content = (
          <>
            <span className={`project-mark${project.dark ? " dark" : ""}`}>
              <img src={`${A}/${project.image}`} alt="" />
            </span>
            <span className="project-copy">
              <span className="project-name">{project.name}</span>
              <span className="project-description">{project.description}</span>
            </span>
            <ArrowIcon />
          </>
        );

        return project.linked ? (
          <a className="project-row" href="#experience" key={`${project.name}-${index}`}>
            {content}
          </a>
        ) : (
          <div className="project-row" key={`${project.name}-${index}`}>
            {content}
          </div>
        );
      })}
    </div>
  );
}

function Portfolio({ activeTab, onTabChange }: { activeTab: Tab; onTabChange: (tab: Tab) => void }) {
  return (
    <section className="portfolio" aria-label="Selected work">
      <div className="tabs" role="tablist" aria-label="Portfolio categories">
        {(["projects", "visuals", "motion"] as Tab[]).map((tab) => (
          <button
            aria-selected={activeTab === tab}
            className={`tab ${activeTab === tab ? "active" : ""}`}
            key={tab}
            onClick={() => onTabChange(tab)}
            role="tab"
            type="button"
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tab-panel" key={activeTab} role="tabpanel">
        {activeTab === "projects" && <ProjectList />}
        {activeTab === "visuals" && (
          <div className="visual-grid">
            {visuals.map((image, index) => (
              <div className={`visual-card visual-${index + 1}`} key={image}>
                <img src={`${A}/${image}`} alt={`Selected visual study ${index + 1}`} />
              </div>
            ))}
          </div>
        )}
        {activeTab === "motion" && (
          <div className="motion-grid">
            <div className="motion-orbit"><span /></div>
            <div className="motion-type">Calm<br />in motion.</div>
            <div className="motion-lines"><span /><span /><span /></div>
          </div>
        )}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience" id="experience">
      <h2 className="eyebrow">Experience</h2>
      <div className="experience-list">
        {experience.map((job, index) => (
          <div className={`experience-row${job.continuation ? " continuation" : ""}`} key={`${job.role}-${index}`}>
            <span className="company-mark">
              {job.image && <img src={`${A}/${job.image}`} alt="" />}
            </span>
            <span className="company-copy">
              <span className="company-name">{job.company}</span>
              <span className="company-place">{job.place}</span>
            </span>
            <span className="role-copy">
              <span className="role-name">{job.role}</span>
              <span className="role-date">{job.date}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  const socials = [
    { label: "LinkedIn", image: "f62ef.svg", href: "https://www.linkedin.com/" },
    { label: "Dribbble", image: "34889.svg", href: "https://dribbble.com/" },
    { label: "Instagram", image: "3b89f.svg", href: "https://www.instagram.com/" },
    { label: "GitHub", image: "1baa5.svg", href: "https://github.com/" },
  ];

  return (
    <footer>
      <div className="elsewhere">
        <h2 className="eyebrow">Elsewhere</h2>
        <div className="contact-row">
          <div className="socials">
            {socials.map((social) => (
              <a aria-label={social.label} href={social.href} key={social.label} rel="noreferrer" target="_blank">
                <img src={`${A}/${social.image}`} alt="" />
              </a>
            ))}
          </div>
          <div className="contact-card">
            <span className="connect-note">Let’s<br />connect</span>
            <span className="contact-label">email</span>
            <a href="mailto:rohitpatelhq@gmail.com">rohitpatelhq@gmail.com</a>
            <span className="contact-label">contact</span>
            <a href="tel:8457899552">8457899552</a>
          </div>
        </div>
      </div>
      <div className="credits">
        <span>© 2026 Rohit. All rights reserved.</span>
        <span>Made with care in Figma</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");

  return (
    <main>
      <div className="page">
        <header>
          <span className="identity">Rohit</span>
          <a className="resume-button" href="mailto:rohitpatelhq@gmail.com?subject=Resume request">
            Resume
            <img src={`${A}/fc2d9.svg`} alt="" />
          </a>
        </header>

        <p className="intro">
          I’m a designer who builds calm, considered interfaces. Based in Seattle. Making things on the web.
        </p>

        <Portfolio activeTab={activeTab} onTabChange={setActiveTab} />
        <Experience />
        <Footer />
      </div>
    </main>
  );
}
