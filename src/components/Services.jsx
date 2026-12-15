import React from "react";
import {ArrowRight, Eye, Globe, Megaphone, PenTool, Settings2} from "lucide-react";
import {priceOf} from "../config";
import {Reveal} from "../hooks/useReveal";

const inr = n => `₹${n.toLocaleString("en-IN")}`;

/* `price` points at an item in PRICING (config.js), so "from" prices stay in
   sync with the calculator. */
const groups = [
  {
    id: "build",
    Icon: Globe,
    title: "Websites, apps & software",
    text: "A fast website that brings enquiries to your WhatsApp, or a full booking system, online store, mobile app or business software.",
    items: ["Business website", "Online booking & payments", "Online store", "Android & iPhone apps", "Ready software from ₹299/month", "Website redesign"],
    price: "website",
    priceLabel: "₹9,999 once · or ₹999/month"
  },
  {
    id: "grow",
    Icon: Megaphone,
    title: "Get found on Google",
    text: "Show up when people nearby search for what you sell, and turn searches into calls.",
    items: ["SEO", "Google Maps listing", "Google & Facebook ads", "Social media posts"],
    price: "gbp"
  },
  {
    id: "brand",
    Icon: PenTool,
    title: "Branding & printing",
    text: "Look professional everywhere: logo, banners, and your brand printed on what you use.",
    items: ["Logo & brand kit", "Banners & posters", "T-shirts & mugs", "Flex & pamphlets", "Visiting cards"],
    price: "logo"
  },
  {
    id: "care",
    Icon: Settings2,
    title: "Setup & care",
    text: "Domain, hosting, email and WhatsApp Business set up for you, then kept running every month.",
    items: ["Domain & business email", "WhatsApp Business", "Maintenance"],
    price: "whatsapp"
  }
];

export default function Services() {
  return (
    <section className="section section--tint sv" id="services" aria-labelledby="services-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Services</p>
          <h2 id="services-title" className="section-title">
            One person for everything <em>your business needs online</em>
          </h2>
        </Reveal>

        <div className="sv__grid">
          {groups.map(({id, Icon, title, text, items, price, priceLabel}, i) => (
            <Reveal as="article" key={id} className={`sv__card sv__card--${id}`} delay={i * 80}>
              <div className="sv__top">
                <span className="sv__icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <span className="sv__price">{priceLabel ?? `from ${inr(priceOf(price))}`}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul className="sv__items">
                {items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="sv__cta">
          <div>
            <b>Not sure what you need?</b>
            <span>See your own website in 10 seconds, or get a price for your exact project.</span>
          </div>
          <div className="sv__cta-actions">
            <a className="btn btn--primary" href="#demo">
              <Eye size={18} aria-hidden="true" /> Free website demo
            </a>
            <a className="btn btn--outline" href="#pricing">
              Price calculator <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
