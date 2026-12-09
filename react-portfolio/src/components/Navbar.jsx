import { useState, useEffect } from "react";
import { Menu, X, Linkedin, Github, Mail } from "lucide-react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activeSection, onNavClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursorActive, setCursorActive] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMove = () => setCursorActive(true);
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div className="cursor-dot" />
      <div className="cursor-outline" />
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <a href="#" className="logo" onClick={(e) => { e.preventDefault(); onNavClick("home"); }}>
            J<span>G</span>.
          </a>
          <ul className={`nav-links ${isOpen ? "active" : ""}`}>
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`nav-link ${activeSection === link.id ? "active" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                    onNavClick(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <a
              href="/assets/Jerry_S_George_Resume.pdf"
              className="btn btn-primary"
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume
            </a>
            <button
              className="hamburger"
              aria-label="Toggle menu"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} strokeWidth={2.5} /> : <Menu size={20} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
