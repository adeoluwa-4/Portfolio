import { useEffect, useRef } from "react";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Pointer effects only make sense with a real mouse, and never against a reduced motion setting. */
const canFollowPointer = () =>
  window.matchMedia(FINE_POINTER).matches && !window.matchMedia(REDUCED_MOTION).matches;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Cursor spotlight. One listener feeds the pointer position to every [data-spotlight]
 * card on screen, so the light crosses the gaps and picks up neighbouring borders too.
 */
export function useSpotlight(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia(FINE_POINTER).matches) return undefined;

    const visible = new Set();
    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      // Read every rect before writing any style, so the browser lays out once.
      const cards = [...visible].map((card) => [card, card.getBoundingClientRect()]);
      cards.forEach(([card, rect]) => {
        card.style.setProperty("--spot-x", `${x - rect.left}px`);
        card.style.setProperty("--spot-y", `${y - rect.top}px`);
      });
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
      });
      queue();
    });
    root.querySelectorAll("[data-spotlight]").forEach((card) => observer.observe(card));

    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      root.classList.add("spotlight-on");
      queue();
    };
    const onLeave = () => root.classList.remove("spotlight-on");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", queue);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [rootRef]);
}

/** Leans its child toward the pointer. The outer box stays still, so the edges never flicker. */
export function Tilt({ className = "", max = 5, children, ...rest }) {
  const innerRef = useRef(null);

  const onPointerMove = (event) => {
    if (event.pointerType !== "mouse" || !canFollowPointer()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = clamp((event.clientX - rect.left) / rect.width, 0, 1) - 0.5;
    const py = clamp((event.clientY - rect.top) / rect.height, 0, 1) - 0.5;
    const inner = innerRef.current;
    inner.classList.add("is-tilting");
    inner.style.transform = `rotateX(${(-py * 2 * max).toFixed(2)}deg) rotateY(${(px * 2 * max).toFixed(2)}deg)`;
  };

  const onPointerLeave = () => {
    innerRef.current.classList.remove("is-tilting");
    innerRef.current.style.transform = "";
  };

  return (
    <div className={`tilt ${className}`} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} {...rest}>
      <div ref={innerRef} className="tilt-inner">
        {children}
      </div>
    </div>
  );
}

/** Pulls its child toward the pointer when it gets close, then springs back. */
export function Magnetic({ children, reach = 48, strength = 0.2, limit = 8 }) {
  const zoneRef = useRef(null);
  const pullRef = useRef(null);

  useEffect(() => {
    if (!canFollowPointer()) return undefined;
    const zone = zoneRef.current;
    const pull = pullRef.current;

    const release = () => {
      pull.classList.remove("is-pulled");
      pull.style.transform = "";
    };
    const onMove = (event) => {
      const rect = zone.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const near = Math.abs(dx) < rect.width / 2 + reach && Math.abs(dy) < rect.height / 2 + reach;
      if (!near) {
        if (pull.classList.contains("is-pulled")) release();
        return;
      }
      pull.classList.add("is-pulled");
      pull.style.transform = `translate(${clamp(dx * strength, -limit, limit)}px, ${clamp(dy * strength, -limit, limit)}px)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
    };
  }, [reach, strength, limit]);

  return (
    <span ref={zoneRef} className="inline-flex">
      <span ref={pullRef} className="magnetic inline-flex">
        {children}
      </span>
    </span>
  );
}

/** Dot that tracks exactly, ring that trails and opens up over anything clickable. */
export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!canFollowPointer()) return undefined;
    const html = document.documentElement;
    const dot = dotRef.current;
    const ring = ringRef.current;
    let frame = 0;
    let x = 0;
    let y = 0;
    let ringX = 0;
    let ringY = 0;

    const follow = () => {
      ringX += (x - ringX) * 0.22;
      ringY += (y - ringY) * 0.22;
      ring.style.translate = `${ringX}px ${ringY}px`;
      // Stop the loop once the ring has caught up.
      frame = Math.hypot(x - ringX, y - ringY) > 0.1 ? requestAnimationFrame(follow) : 0;
    };
    const onMove = (event) => {
      if (event.pointerType !== "mouse") return hide();
      x = event.clientX;
      y = event.clientY;
      if (!html.classList.contains("has-cursor")) {
        ringX = x;
        ringY = y;
        html.classList.add("has-cursor");
      }
      dot.style.translate = `${x}px ${y}px`;
      ring.classList.toggle("is-active", Boolean(event.target.closest?.("a, button")));
      if (!frame) frame = requestAnimationFrame(follow);
      return undefined;
    };
    const hide = () => html.classList.remove("has-cursor");
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    html.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      html.removeEventListener("pointerleave", hide);
      hide();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="cursor">
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
