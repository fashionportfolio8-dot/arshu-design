import { useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";

const pages = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Inspiration", path: "/inspiration" },
  { label: "Mood Board", path: "/mood-board" },
  { label: "Colour Board", path: "/colour-board" },
  { label: "Illustration", path: "/illustration" },
  { label: "Final Output", path: "/final-output" },
  { label: "Projects", path: "/projects" },
  { label: "Story", path: "/story" },
  { label: "Reach", path: "/contact" },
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
  const location = useLocation();
  const isHome = location.pathname === "/";
  return (
    <>
      <header className="site-header">
        <button className="menu-trigger" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={17} strokeWidth={1.4} /><span>MENU</span>
        </button>
        <Link to="/" className="wordmark">ARSHU <span>DESIGNER</span></Link>
        <NavLink to="/about" className="about-link">ABOUT</NavLink>
      </header>
      {open && (
        <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div className="menu-top">
            <span className="eyebrow">EXPLORE THE PORTFOLIO</span>
            <button className="close-menu" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
          </div>
          <nav className="menu-list">
            {pages.filter(p => p.path !== "/").map((page, i) => (
              <NavLink key={page.path} to={page.path} onClick={() => setOpen(false)}>
                <span className="menu-index">0{i + 1}</span><span>{page.label}</span><ArrowUpRight size={19} />
              </NavLink>
            ))}
          </nav>
          <span className="menu-foot">ARSHU DESIGNER · FASHION PORTFOLIO</span>
        </div>
      )}
    </>
  );
}

function Home() {
  return (
    <main className="home-hero">
      <div className="hero-grain" />
      <div className="hero-copy">
        <span className="eyebrow">A STUDY IN FORM · TEXTURE · MOVEMENT</span>
        <h1>INTO THE<br /><em>QUIET WILD.</em></h1>
        <p>A fashion design portfolio shaped by instinct, imagination and the beauty of detail.</p>
        <Link to="/projects" className="text-link">EXPLORE THE PORTFOLIO <ArrowUpRight size={15} /></Link>
      </div>
      <div className="panther-placeholder" aria-label="Panther artwork placeholder">
        <div className="mist mist-one" /><div className="mist mist-two" />
        <div className="panther-silhouette"><span /></div>
        <span className="art-note">THE PANTHER STUDY<br />01 — FORM IN MOTION</span>
      </div>
      <div className="hero-bottom"><span>INDEPENDENT FASHION DESIGN</span><span>SCROLL TO DISCOVER <ArrowDown size={13} /></span><span>EST. 2026</span></div>
    </main>
  );
}

function ContentPage({ title, path }: { title: string; path: string }) {
  return (
    <main className="content-page">
      <div className="page-kicker">ARSHU DESIGNER <span> / </span> {title.toUpperCase()}</div>
      <div className="page-heading">
        <span className="eyebrow">THE CREATIVE PORTFOLIO</span>
        <h1>{title}<i>.</i></h1>
        <p>{descriptions[path]}</p>
      </div>
      <section className="empty-gallery">
        <div className="empty-mark">A<span>.</span></div>
        <p>THIS SPACE IS READY FOR YOUR WORK</p>
        <span>Images, films and project details will appear here once added through the private studio dashboard.</span>
      </section>
      <div className="page-foot"><span>ARSHU DESIGNER</span><span>CREATIVE ARCHIVE · 2026</span></div>
    </main>
  );
}

function NotFound() {
  return <main className="content-page"><div className="page-heading"><span className="eyebrow">404 — PAGE NOT FOUND</span><h1>Lost in the wild<i>.</i></h1><Link className="text-link" to="/">RETURN HOME <ArrowUpRight size={15} /></Link></div></main>;
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        {pages.filter(p => p.path !== "/").map(page => (
          <Route key={page.path} path={page.path} element={<ContentPage title={page.label} path={page.path} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}