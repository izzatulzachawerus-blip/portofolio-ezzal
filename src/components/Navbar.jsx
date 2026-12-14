import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Portfolio", "#portfolio"],
  ["Mulazamah", "#mulazamah"],
  ["Services", "#services"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
  ["Penutupan", "#penutupan"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = links
        .map(([, href]) => document.querySelector(href))
        .filter(Boolean);
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= 150)
        .pop();
      if (current) setActive(`#${current.id}`);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-container">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Go to home"
        >
          <span className="brand-mark">IZ</span>
          <span className="brand-name">
            IZ<span>.</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav className={`main-nav ${open ? "nav-open" : ""}`}>
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={active === href ? "active" : ""}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}