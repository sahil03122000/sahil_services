import React, {useEffect, useRef, useState} from "react";

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Cards that get the light that follows the mouse.
const SPOT = ".service-card, .plan, .why-card, .work-card, .client-review, .faq__item, .calc__group, .demo-form-card, .quote";

/* Site-wide motion: reading progress bar, cursor glow, card spotlight and
   3D tilt on [data-tilt]. Everything is skipped for reduced motion. */
export function useFx() {
  useEffect(() => {
    const progress = document.querySelector(".fx-progress");
    const cursor = document.querySelector(".fx-cursor");
    let frame = 0;
    let mouse = null;

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = document.documentElement.scrollHeight - innerHeight;
        if (progress) progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, {passive: true});
    addEventListener("resize", onScroll);

    if (reduced()) {
      return () => {
        removeEventListener("scroll", onScroll);
        removeEventListener("resize", onScroll);
      };
    }

    let tilted = null;
    let raf = 0;
    const paint = () => {
      raf = 0;
      if (!mouse) return;
      const {x, y, target} = mouse;
      if (cursor) cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      const card = target.closest?.(SPOT);
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${x - r.left}px`);
        card.style.setProperty("--my", `${y - r.top}px`);
      }

      const tilt = target.closest?.("[data-tilt]");
      if (tilted && tilted !== tilt) {
        tilted.style.removeProperty("--rx");
        tilted.style.removeProperty("--ry");
      }
      tilted = tilt;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (x - r.left) / r.width - 0.5;
        const py = (y - r.top) / r.height - 0.5;
        const k = Number(tilt.dataset.tilt) || 8;
        tilt.style.setProperty("--ry", `${(px * k).toFixed(2)}deg`);
        tilt.style.setProperty("--rx", `${(-py * k).toFixed(2)}deg`);
      }
    };
    const onMove = e => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mouse = {x: e.clientX, y: e.clientY, target: e.target};
      cursor?.classList.add("is-on");
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => cursor?.classList.remove("is-on");

    addEventListener("pointermove", onMove, {passive: true});
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(frame);
    };
  }, []);
}

/* Background layers used by useFx. */
export function FxLayers() {
  return (
    <>
      <div className="fx-aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="fx-cursor" aria-hidden="true" />
      <div className="fx-progress" aria-hidden="true" />
    </>
  );
}

/* Counts up from 0 to `to` the first time it scrolls into view. */
export function CountUp({to, duration = 1400, delay = 0}) {
  const ref = useRef(null);
  const [value, setValue] = useState(() => (typeof window !== "undefined" && reduced() ? to : 0));

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced() || !("IntersectionObserver" in window)) {
      setValue(to);
      return undefined;
    }
    let raf = 0;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timer = setTimeout(() => {
        const start = performance.now();
        const step = now => {
          const t = Math.min(1, (now - start) / duration);
          setValue(Math.round(to * (1 - Math.pow(1 - t, 4))));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      }, delay);
    });
    io.observe(node);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [to, duration, delay]);

  return <span ref={ref}>{value}</span>;
}

/* Splits text into words that animate in one after another (see .w). */
export function Words({text, start = 0}) {
  return text.split(" ").map((word, i) => (
    <React.Fragment key={`${word}-${i}`}>
      <span className="w" style={{"--i": start + i}}>
        {word}
      </span>{" "}
    </React.Fragment>
  ));
}
