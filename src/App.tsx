import { useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Instagram, Linkedin, Menu, X } from "lucide-react";

const pages = [
  { label: "Home", path: "/" }, { label: "About", path: "/about" },
  { label: "Inspiration", path: "/inspiration" }, { label: "Mood Board", path: "/mood-board" },
  { label: "Colour Board", path: "/colour-board" }, { label: "Illustration", path: "/illustration" },
  { label: "Final Output", path: "/final-output" }, { label: "Projects", path: "/projects" },
  { label: "Story", path: "/story" }, { label: "Reach", path: "/contact" },
  { label: "Achievements & Exhibitions", path: "/achievements" },
];

const descriptions: Record<string, string> = {
  "/about": "A little about the designer, the point of view, and the craft behind each collection.",
  "/inspiration": "References, places, textures and moments that begin a creative thought.",
  "/mood-board": "Visual worlds taking shape through images, materials, silhouettes and detail.",
  "/colour-board": "A considered language of colour, tone and material.",
  "/illustration": "Fashion illustrations, studies and ideas drawn into form.",
  "/final-output": "The finished expression: garments, details and completed collections.",
  "/projects": "Selected work and creative explorations, presented as they are added.",
  "/story": "The chapters, influences and experiences behind the work.",
  "/contact": "For collaborations, enquiries and conversations.",
  "/achievements": "Exhibitions, recognitions, showcases and milestones.",
};

function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <header className="site-header">
      <button className="menu-trigger" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={22} strokeWidth={1.25}/><span>MENU</span></button>
      <Link to="/" className="brand-lockup"><span className="wordmark">ARSHU DESIGNER</span><span className="brand-tagline">FASHION · ART · CREATIVITY</span></Link>
      <NavLink to="/about" className="about-link">ABOUT <span className="profile-mark">◎</span></NavLink>
    </header>
    {open && <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site navigation">
      <div className="menu-top"><span className="eyebrow">EXPLORE THE PORTFOLIO</span><button className="close-menu" onClick={() => setOpen(false)} aria-label="Close menu"><X/></button></div>
      <nav className="menu-list">{pages.filter(p => p.path !== "/").map((page, i) =>
        <NavLink key={page.path} to={page.path} onClick={() => setOpen(false)}><span className="menu-index">{String(i + 1).padStart(2,"0")}</span><span>{page.label}</span><ArrowUpRight size={18}/></NavLink>
      )}</nav>
      <span className="menu-foot">ARSHU DESIGNER · FASHION PORTFOLIO</span>
    </div>}
  </>;
}

const featured = [
  { name: "COLLECTION", tone: "look" }, { name: "ILLUSTRATION", tone: "sketch" },
  { name: "MOOD BOARD", tone: "mood" }, { name: "FINAL OUTPUT", tone: "final" },
  { name: "PROJECTS", tone: "project" },
];

function Home() {
  const [projectOffset, setProjectOffset] = useState(0);
  const visibleProjects = [...featured.slice(projectOffset), ...featured.slice(0, projectOffset)];
  return <main className="home-page">
    <div className="botanical-wash" aria-hidden="true"/>
    <div className="home-copy">
      <div className="overline"><span>OUR PORTFOLIO</span><i/></div>
      <h1>SELECTED<br/>PROJECTS.</h1>
      <p className="hero-subtitle">Ideas into Iconic Creations</p>
      <Link to="/projects" className="outline-cta">EXPLORE PROJECTS <ArrowRight size={17}/></Link>
    </div>

    <div className="panther-stage" aria-label="Black panther artwork area">
      <div className="stage-haze haze-a"/><div className="stage-haze haze-b"/>
      <div className="panther-placeholder">
        <span className="panther-back"/><span className="panther-head"/><span className="panther-ear ear-a"/><span className="panther-ear ear-b"/>
        <span className="panther-leg leg-a"/><span className="panther-leg leg-b"/><span className="panther-tail"/>
        <span className="panther-eye eye-a"/><span className="panther-eye eye-b"/>
      </div>
      <span className="panther-caption">FASHION · ART<br/>CREATIVE EXPRESSION</span>
    </div>

    <aside className="intro-glass">
      <h2>A showcase of our creative journey through fashion, art and innovation.</h2>
      <span className="short-rule"/>
      <p>Fashion collections<br/>Conceptual designs<br/>Couture projects<br/>Creative experiments</p>
      <button className="showreel-link" type="button" aria-label="Showreel coming soon"><span className="play-dot">▶</span> WATCH SHOWREEL</button>
    </aside>

    <div className="page-progress"><span>01</span><i/><b/><b/><b/><i/><span>11</span></div>

    <section id="featured" className="featured-strip" aria-label="Featured portfolio sections">
      <div className="featured-label"><span>EXPLORE<br/>COLLECTIONS</span><i/><div className="carousel-arrows"><button aria-label="Previous projects" onClick={() => setProjectOffset((value) => (value + featured.length - 1) % featured.length)}>‹</button><button aria-label="Next projects" onClick={() => setProjectOffset((value) => (value + 1) % featured.length)}>›</button></div></div>
      <div className="featured-cards">{visibleProjects.map((item) => <Link to={item.name === "ILLUSTRATION" ? "/illustration" : item.name === "MOOD BOARD" ? "/mood-board" : item.name === "FINAL OUTPUT" ? "/final-output" : "/projects"} className={`feature-card ${item.tone}`} key={item.name}><span>{item.name}</span><ArrowUpRight className="feature-arrow" size={15}/></Link>)}</div>
    </section>

    <div className="social-follow"><span>FOLLOW ME</span><i/><div><a href="#" aria-label="Instagram"><Instagram size={17}/></a><a href="#" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="#" aria-label="Behance">Bē</a></div></div>
    <a href="#featured" className="scroll-cue"><span className="mouse-shape"/><span>SCROLL DOWN</span><ArrowDown size={13}/></a>
    <div className="home-footnote">DESIGNING TIMELESS FASHION EXPERIENCES</div>
  </main>;
}

function AboutPage() {
  return <main className="about-page">
    <div className="about-atmosphere" aria-hidden="true"/>
    <div className="about-kicker">ARSHU DESIGNER <span>/</span> THE DESIGNER</div>
    <section className="about-hero">
      <div className="about-panther-art" aria-hidden="true"><span className="about-panther-glow"/><span className="about-panther-shape"/></div>
      <div className="about-copy-panel">
        <span className="eyebrow">A CREATIVE POINT OF VIEW</span>
        <h1>Crafting stories<br/>through <i>fashion.</i></h1>
        <span className="about-rule"/>
        <p className="about-lead">I am Arshu — a fashion designer drawn to the meeting point of imagination, nature and thoughtful design.</p>
        <p className="about-body">My creative process is a journey of observation and exploration: collecting inspiration, studying colour and texture, shaping ideas through illustration, and bringing each concept closer to its final form.</p>
        <p className="about-body">This portfolio is a living archive of that journey — a place for experiments, stories and considered expressions of personal style.</p>
        <div className="about-signature">Arshu<span>.</span></div>
      </div>
      <div className="about-fashion-art" aria-hidden="true"><div className="dress-form"><i/><b/><em/></div><span className="fashion-caption">FORM · FABRIC · FEELING</span></div>
    </section>
    <section className="about-values">
      <article><span>01</span><h2>DESIGN PHILOSOPHY</h2><p>Finding beauty in contrast, detail and the quiet power of a strong silhouette.</p></article>
      <article><span>02</span><h2>CREATIVE PROCESS</h2><p>Research, mood, colour, illustration and refinement — each stage informs the next.</p></article>
      <article><span>03</span><h2>DESIGN LANGUAGE</h2><p>Expressive yet considered, with a curiosity for material, form and storytelling.</p></article>
    </section>
    <div className="about-footer"><span>ARSHU DESIGNER</span><span>PERSONAL PORTFOLIO · 2026</span></div>
  </main>;
}

function ContentPage({ title, path }: { title: string; path: string }) {
  return <main className="content-page">
    <div className="page-kicker">ARSHU DESIGNER <span>/</span> {title.toUpperCase()}</div>
    <div className="page-heading"><span className="eyebrow">THE CREATIVE PORTFOLIO</span><h1>{title}<i>.</i></h1><p>{descriptions[path]}</p></div>
    <section className="empty-gallery"><div className="empty-mark">A<span>.</span></div><p>THIS SPACE IS READY FOR YOUR WORK</p><span>Images, films and project details will appear here once added through the private studio dashboard.</span></section>
    <div className="page-foot"><span>ARSHU DESIGNER</span><span>CREATIVE ARCHIVE · 2026</span></div>
  </main>;
}

function NotFound() { return <main className="content-page"><div className="page-heading"><span className="eyebrow">404 — PAGE NOT FOUND</span><h1>Lost in the wild<i>.</i></h1><Link className="text-link" to="/">RETURN HOME <ArrowUpRight size={15}/></Link></div></main>; }

export default function App() {
  const location = useLocation();
  return <div className={`app-shell ${location.pathname === "/" ? "is-home" : ""}`}><Header/><Routes>
    <Route path="/" element={<Home/>}/>
    {pages.filter(p => p.path !== "/").map(page => <Route key={page.path} path={page.path} element={page.path === "/about" ? <AboutPage/> : <ContentPage title={page.label} path={page.path}/>}/>)}
    <Route path="*" element={<NotFound/>}/>
  </Routes></div>;
}
