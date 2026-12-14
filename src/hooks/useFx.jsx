import React, {useEffect, useRef, useState} from "react";

const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* Counts up from 0 to `to` the first time it scrolls into view. */
export function CountUp({to, duration = 1200, delay = 0}) {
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
