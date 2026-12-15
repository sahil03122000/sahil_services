import React, {useEffect, useState} from "react";
import WhatsAppIcon from "./WhatsAppIcon";
import {whatsappUrl} from "../config";

export default function WhatsAppFab() {
  // Hidden at the top (the hero has its own button) and over the pricing
  // cards, FAQ and contact form, so it never covers their buttons.
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    // Sections whose own buttons already open WhatsApp, and the FAQ, where
    // the button would sit on top of the question arrows.
    const zones = ["plans", "faq", "contact"].map(id => document.getElementById(id)).filter(Boolean);
    const inZone = new Set();
    let atTop = window.scrollY < 400;
    const update = () => setHidden(atTop || inZone.size > 0);
    const onScroll = () => {
      const next = window.scrollY < 400;
      if (next !== atTop) {
        atTop = next;
        update();
      }
    };
    let io;
    if (zones.length && "IntersectionObserver" in window) {
      io = new IntersectionObserver(entries => {
        entries.forEach(e => (e.isIntersecting ? inZone.add(e.target) : inZone.delete(e.target)));
        update();
      }, {rootMargin: "0px 0px -30% 0px"});
      zones.forEach(z => io.observe(z));
    }
    update();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  return (
    <a
      className={`fab ${hidden ? "is-hidden" : ""}`}
      href={whatsappUrl("Hi Sahil, I'd like to discuss a website for my business.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (opens in a new tab)"
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden}
    >
      <span className="fab__ping" aria-hidden="true" />
      <WhatsAppIcon size={28} />
    </a>
  );
}
