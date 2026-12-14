import React, {useEffect, useState} from "react";
import WhatsAppIcon from "./WhatsAppIcon";
import {whatsappUrl} from "../config";

export default function WhatsAppFab() {
  // Hidden at the top (the hero has its own button) and over the contact
  // form, so it never covers the form's buttons.
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const contact = document.getElementById("contact");
    let atTop = window.scrollY < 400;
    let onContact = false;
    const update = () => setHidden(atTop || onContact);
    const onScroll = () => {
      const next = window.scrollY < 400;
      if (next !== atTop) {
        atTop = next;
        update();
      }
    };
    let io;
    if (contact && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([e]) => {
        onContact = e.isIntersecting;
        update();
      }, {rootMargin: "0px 0px -30% 0px"});
      io.observe(contact);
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
