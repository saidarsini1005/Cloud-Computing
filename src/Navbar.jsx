import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Github, Menu, X } from "lucide-react";
import StudentProfileModal from "./StudentProfileModal.jsx";

const primaryLinks = [
  { label: "HOME", to: "/" },
  { label: "HACKATHON", to: "/hackathon" },
  { label: "PROJECTS", to: "/projects" },
  { label: "SKILLS LEARN", to: "/skills-learn" },
  { label: "CAREERS", to: "/careers" },
];

export default function Navbar() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [subjectsOpen, setSubjectsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const closeMenus = () => {
    setMobileOpen(false);
    setSubjectsOpen(false);
  };

  return (
    <>
      <header className="top-nav">
        <div className="nav-inner">
          <button type="button" className="brand-button" onClick={() => setProfileOpen(true)} aria-label="Open Sai Darsini student profile">
            <span className="brand-monogram">SD</span>
            <span className="brand-name">HAWKINS LABS <i>•</i> SAI DARSINI</span>
          </button>
          <button type="button" className="mobile-menu-toggle" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? "Close navigation" : "Open navigation"}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav className={`nav-links${mobileOpen ? " is-open" : ""}`} aria-label="Primary navigation">
            {primaryLinks.slice(0, 1).map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={closeMenus} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>{item.label}</NavLink>
            ))}
            <div className="subjects-menu">
              <button type="button" className={`nav-link subjects-trigger${subjectsOpen || location.pathname === "/cloud-computing" ? " active" : ""}`} onClick={() => setSubjectsOpen((open) => !open)} aria-expanded={subjectsOpen}>
                SUBJECTS <ChevronDown size={14} />
              </button>
              {subjectsOpen && (
                <div className="subjects-dropdown">
                  <Link to="/cloud-computing" onClick={closeMenus}>Cloud Computing <small>22IT102003 · Sem VI</small></Link>
                  <a href="https://saidarsini1005.github.io/Data-Science" target="_blank" rel="noreferrer" onClick={closeMenus}>Data Science Library <small>DS3L01 · Sem V</small></a>
                  <a className="dropdown-github" href="https://github.com/saidarsini1005/Data-Science" target="_blank" rel="noreferrer" onClick={closeMenus}><Github size={14} /> GitHub repository</a>
                </div>
              )}
            </div>
            {primaryLinks.slice(1).map((item) => (
              <NavLink key={item.to} to={item.to} onClick={closeMenus} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>{item.label}</NavLink>
            ))}
          </nav>
        </div>
      </header>
      <StudentProfileModal isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
    </>
  );
}
