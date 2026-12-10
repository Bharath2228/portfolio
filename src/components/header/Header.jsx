import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Moon, Sun, List, X } from '@phosphor-icons/react';
import "./header.css";
import useTheme from "../shared/useTheme";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const Header = () => {
  const { pathname } = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(null);

  // Highlight the link of the section crossing the middle of the viewport.
  useEffect(() => {
    setActive(null);
    if (pathname !== "/" || typeof IntersectionObserver === "undefined") return undefined;

    const sections = ["top", ...links.map((link) => link.id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id === "top" ? null : entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="header">
      <nav className="nav container" aria-label="Main">
        <a href="/#top" className="nav__logo">Bharath Prakash</a>

        <ul className={`nav__list ${menuOpen ? "nav__list--open" : ""}`}>
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`/#${link.id}`}
                className={`nav__link${active === link.id ? " nav__link--active" : ""}`}
                aria-current={active === link.id ? "true" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav__controls">
          <button type="button" className="nav__icon-btn" onClick={toggleTheme} aria-label="Switch light and dark mode">
            {isDark ? <Sun size={18} weight="bold" /> : <Moon size={18} weight="bold" />}
          </button>
          <button
            type="button"
            className="nav__icon-btn nav__menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
