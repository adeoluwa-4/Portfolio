import { useEffect, useRef } from "react";
import { links } from "../data.js";
import { Magnetic, CustomCursor, useSpotlight } from "./interactions.jsx";
import { BackToTop, SiteNav } from "./SiteNav.jsx";

const Contact = () => (
  <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-8 md:px-10" id="contact">
    <div data-spotlight className="scroll-reveal rounded-[2rem] border border-white/10 p-8 shadow-2xl">
      <h2 className="text-3xl font-semibold">Let’s build something great</h2>
      <p className="mt-4 max-w-2xl leading-7 text-slate-300">
        I’m interested in opportunities where I can contribute, learn fast, and ship useful
        products. Reach out for internships, collaborations, or tech conversations.
      </p>
      <div className="mt-6 flex flex-wrap gap-4">
        <Magnetic>
          <a href={links.email} className="btn btn-primary">
            Email me
          </a>
        </Magnetic>
        <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn">
          LinkedIn
        </a>
        <a href={links.github} target="_blank" rel="noreferrer" className="btn">
          GitHub
        </a>
      </div>
    </div>
  </section>
);

/** Everything the pages share: nav, background layers, reveal on scroll, contact and cursor. */
export function PageShell({ page, className = "", children }) {
  const rootRef = useRef(null);
  const layersRef = useRef(null);

  useSpotlight(rootRef);

  // React renders after the browser has already looked for the #target, so jump there ourselves.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const layers = layersRef.current;
    if (!root || !layers) return undefined;

    const revealItems = root.querySelectorAll(".scroll-reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    revealItems.forEach((item) => revealObserver.observe(item));

    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let scrollDepth = 0;

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    const applyParallax = () => {
      frameId = 0;
      layers.style.setProperty("--parallax-deep-x", `${pointerX * -56}px`);
      layers.style.setProperty("--parallax-deep-y", `${pointerY * -28 + scrollDepth * -68}px`);
      layers.style.setProperty("--parallax-mid-x", `${pointerX * 44}px`);
      layers.style.setProperty("--parallax-mid-y", `${pointerY * 28 + scrollDepth * -42}px`);
      layers.style.setProperty("--parallax-near-x", `${pointerX * -34}px`);
      layers.style.setProperty("--parallax-near-y", `${pointerY * 36 + scrollDepth * 28}px`);
      layers.style.setProperty("--parallax-grid-x", `${pointerX * 24}px`);
      layers.style.setProperty("--parallax-grid-y", `${pointerY * 18 + scrollDepth * -22}px`);
    };

    const queueParallax = () => {
      if (!frameId) frameId = window.requestAnimationFrame(applyParallax);
    };

    const updatePointer = (event) => {
      pointerX = clamp((event.clientX / window.innerWidth - 0.5) * 2, -1, 1);
      pointerY = clamp((event.clientY / window.innerHeight - 0.5) * 2, -1, 1);
      queueParallax();
    };

    const resetPointer = () => {
      pointerX = 0;
      pointerY = 0;
      queueParallax();
    };

    const updateScroll = () => {
      const maxScrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = clamp(window.scrollY / maxScrollable, 0, 1);
      scrollDepth = (progress - 0.5) * 2;
      queueParallax();
    };

    updateScroll();
    applyParallax();
    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("pointerleave", resetPointer, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      revealObserver.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div ref={rootRef} id="top" className={`portfolio-bg parallax-root relative min-h-screen text-white ${className}`}>
      <div ref={layersRef} className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="parallax-layer parallax-deep">
          <div className="slideshow-layer" />
        </div>
        <div className="parallax-layer parallax-mid">
          <div className="ambient-orb ambient-orb-a" />
        </div>
        <div className="parallax-layer parallax-near">
          <div className="ambient-orb ambient-orb-b" />
        </div>
        <div className="parallax-layer parallax-grid">
          <div className="ambient-grid" />
        </div>
      </div>

      <SiteNav page={page} />
      <main>
        {children}
        <Contact />
      </main>
      <BackToTop />
      <CustomCursor />
    </div>
  );
}
