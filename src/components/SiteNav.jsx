import { useEffect, useRef, useState } from "react";

const projectLinks = [
  { href: "#world-cup", label: "World Cup 2026 Predictor", note: "Machine learning" },
  { href: "#schedai", label: "SchedAI", note: "iOS app" },
  { href: "#roster", label: "Roster", note: "Daily NBA game" },
  { href: "#voice-preserve", label: "Voice Preserve", note: "AI tool" },
  { href: "#more-builds", label: "More builds", note: "Four smaller projects" },
];

const sections = ["about", "projects", "experience", "contact"];
const pageLinks = [
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#contact", id: "contact", label: "Contact" },
];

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

export function SiteNav({ resumeHref }) {
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  // Only one menu is ever open: "projects" on desktop, "mobile" on small screens.
  const [menu, setMenu] = useState(null);
  const close = () => setMenu(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const line = window.innerHeight * 0.35;
      const current = sections.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= line).pop();
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? "contact" : current || "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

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
        <a href="#top" onClick={close} className="nav-name">
          Ade Adekoya
        </a>

        <div className="hidden items-center gap-1 md:flex">
          <a href="#about" {...linkProps("about")}>
            About
          </a>
          <div
            className="relative"
            onPointerEnter={(event) => event.pointerType === "mouse" && setMenu("projects")}
            onPointerLeave={(event) => event.pointerType === "mouse" && close()}
            onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
          >
            <button
              type="button"
              aria-expanded={menu === "projects"}
              aria-controls="menu-projects"
              // A mouse has already opened it by hovering, so its click must not close it again.
              onClick={(event) => setMenu(menu === "projects" && event.detail === 0 ? null : "projects")}
              {...linkProps("projects")}
            >
              Projects <Chevron />
            </button>
            <div id="menu-projects" className={`menu ${menu === "projects" ? "is-open" : ""}`}>
              <div className="menu-surface">
                <ProjectList onPick={close} />
              </div>
            </div>
          </div>
          {pageLinks.map((item) => (
            <a key={item.id} href={item.href} {...linkProps(item.id)}>
              {item.label}
            </a>
          ))}
          <a href={resumeHref} target="_blank" rel="noreferrer" className="nav-resume ml-3">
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
          <a href="#about" onClick={close} className="menu-item">
            About
          </a>
          <p className="menu-label">Projects</p>
          <ProjectList onPick={close} />
          <hr className="menu-rule" />
          {pageLinks.map((item) => (
            <a key={item.id} href={item.href} onClick={close} className="menu-item">
              {item.label}
            </a>
          ))}
          <a href={resumeHref} target="_blank" rel="noreferrer" onClick={close} className="menu-item">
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
