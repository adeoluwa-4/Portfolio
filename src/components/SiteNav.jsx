import { useEffect, useRef, useState } from "react";
import { links, projects } from "../data.js";

const projectLinks = [
  ...projects.slice(0, 4).map((project) => ({
    href: `/projects/#${project.id}`,
    label: project.title,
    note: project.kind,
  })),
  { href: "/projects/", label: "All projects", note: `${projects.length} builds` },
];

// In page order. A page only has some of these, and the nav marks the one being read.
const sections = ["experience", "projects", "about", "contact"];

const Chevron = () => (
  <svg aria-hidden="true" viewBox="0 0 12 12" className="nav-chevron h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ProjectList = ({ onPick }) => (
  <ul>
    {projectLinks.map((item) => (
      <li key={item.href}>
        <a href={item.href} onClick={onPick} className="menu-item">
          <span>{item.label}</span>
          <span className="menu-note">{item.note}</span>
        </a>
      </li>
    ))}
  </ul>
);

export function SiteNav({ page }) {
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const onProjectsPage = page === "projects";
  // Only one menu is ever open: "projects" on desktop, "mobile" on small screens.
  const [menu, setMenu] = useState(null);
  const close = () => setMenu(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const line = window.innerHeight * 0.35;
      const current = sections.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= line).pop();
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? "contact" : current || (onProjectsPage ? "projects" : ""));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onProjectsPage]);

  useEffect(() => {
    if (!menu) return undefined;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setMenu(null);
      headerRef.current.querySelector(`[aria-controls="menu-${menu}"]`)?.focus();
    };
    const onOutside = (event) => {
      if (!headerRef.current.contains(event.target)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onOutside);
    };
  }, [menu]);

  const linkProps = (id) => ({
    className: "nav-link",
    "aria-current": active === id ? "true" : undefined,
  });

  return (
    <header ref={headerRef} className={`site-nav ${scrolled || menu === "mobile" ? "is-scrolled" : ""}`}>
      <nav aria-label="Main" className="site-nav-bar mx-auto flex max-w-6xl items-center justify-between px-6 md:px-10">
        <a href={onProjectsPage ? "/" : "#top"} onClick={close} className="nav-name">
          Ade Adekoya
        </a>

        <div className="hidden items-center gap-1 md:flex">
          <a href="/#experience" {...linkProps("experience")}>
            Experience
          </a>
          <div
            className="relative flex items-center"
            onPointerEnter={(event) => event.pointerType === "mouse" && setMenu("projects")}
            onPointerLeave={(event) => event.pointerType === "mouse" && close()}
            onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
          >
            <a href="/projects/" {...linkProps("projects")}>
              Projects
            </a>
            {/* The link goes to the page. This opens the list for keyboard and touch. */}
            <button
              type="button"
              aria-label="Show project list"
              aria-expanded={menu === "projects"}
              aria-controls="menu-projects"
              // A mouse has already opened it by hovering, so its click must not close it again.
              onClick={(event) => setMenu(menu === "projects" && event.detail === 0 ? null : "projects")}
              className="nav-toggle"
            >
              <Chevron />
            </button>
            <div id="menu-projects" className={`menu ${menu === "projects" ? "is-open" : ""}`}>
              <div className="menu-surface">
                <ProjectList onPick={close} />
              </div>
            </div>
          </div>
          <a href="/#about" {...linkProps("about")}>
            About
          </a>
          <a href="#contact" {...linkProps("contact")}>
            Contact
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" className="nav-link">
            GitHub
          </a>
          <a href={links.resume} target="_blank" rel="noreferrer" className="nav-resume ml-3">
            Resume
          </a>
        </div>

        <button
          type="button"
          className="nav-link -mr-3 md:hidden"
          aria-expanded={menu === "mobile"}
          aria-controls="menu-mobile"
          onClick={() => setMenu(menu === "mobile" ? null : "mobile")}
        >
          {menu === "mobile" ? "Close" : "Menu"} <Chevron />
        </button>
      </nav>

      <div id="menu-mobile" className={`menu menu-mobile md:hidden ${menu === "mobile" ? "is-open" : ""}`}>
        <div className="menu-surface">
          <a href="/#experience" onClick={close} className="menu-item">
            Experience
          </a>
          <p className="menu-label">Projects</p>
          <ProjectList onPick={close} />
          <hr className="menu-rule" />
          <a href="/#about" onClick={close} className="menu-item">
            About
          </a>
          <a href="#contact" onClick={close} className="menu-item">
            Contact
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" onClick={close} className="menu-item">
            GitHub
          </a>
          <a href={links.resume} target="_blank" rel="noreferrer" onClick={close} className="menu-item">
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}

export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a href="#top" aria-label="Back to top" className={`back-to-top ${shown ? "is-shown" : ""}`}>
      <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
