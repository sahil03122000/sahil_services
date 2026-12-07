import React, {useEffect, useRef, useState} from "react";
import {ArrowUpRight, Check, ChevronLeft, ChevronRight, Pause, Play} from "lucide-react";
import {whatsappUrl} from "../config";
import {Reveal} from "../hooks/useReveal";

const shot = name => `${import.meta.env.BASE_URL}assets/software/${name}`;

// How long each screenshot stays on screen in the demo reel (ms).
const SLIDE_MS = 4000;

/* Software built so far. Each slide is a real screenshot of the product.
   `frame`: "phone" draws a phone around it, "browser" a browser window,
   "raw" shows the image as it is (it already has its own frame). */
const products = [
  {
    id: "photodundo",
    name: "PhotoDundo",
    kind: "Event photo app",
    tone: "#a3243b",
    text: "Guests scan a QR at the wedding or party, take one selfie and get every photo they are in, sorted into albums like Haldi, Sangeet and Stage. Photographers upload in bulk and sell HD photos.",
    points: [
      "Finds a guest's photos from one selfie",
      "QR poster & live photo wall",
      "Themes for shaadi, haldi, birthday",
      "HD photo sales by UPI"
    ],
    tech: ["Next.js", "Supabase", "Face match", "Razorpay"],
    link: {label: "Open PhotoDundo", url: "https://photodundo.netlify.app/"},
    slides: [
      {src: "photodundo-home.jpg", frame: "phone", alt: "PhotoDundo home page: every guest gets their photos from one selfie"},
      {src: "photodundo-guest.jpg", frame: "phone", alt: "Guest page of a wedding event with a Selfie lo button and photo albums"},
      {src: "photodundo-themes.jpg", frame: "phone", alt: "Event themes such as Royal Shaadi and Haldi / Mehndi"}
    ]
  },
  {
    id: "restro",
    name: "Restro QR",
    kind: "Restaurant & café ordering",
    tone: "#b7791f",
    text: "Guests scan the QR on their table, pick dishes with size, spice and toppings, and pay by UPI or cash. The owner, reception, kitchen and waiters each get their own screen with voice alerts.",
    points: [
      "QR menu for every table",
      "Kitchen, waiter & reception screens",
      "Voice alerts for new orders",
      "Many restaurants from one panel"
    ],
    tech: ["React", "Node.js", "Live updates"],
    slides: [
      {src: "restro-menu.jpg", frame: "phone", alt: "Restro QR guest menu with dishes, prices and spice levels"},
      {src: "restro-dashboard.jpg", frame: "browser", domain: "Owner dashboard", alt: "Restro QR owner dashboard with today's orders, tables and waiters"},
      {src: "restro-qr.jpg", frame: "browser", domain: "Tables & QR codes", alt: "Printable QR codes for each restaurant table"}
    ]
  },
  {
    id: "dukaan",
    name: "Dukaan Manager",
    kind: "Billing & stock for shops",
    tone: "#0f7a55",
    text: "Billing software for kirana, medical, clothing and other shops, in simple Hinglish. Scan a barcode, make the bill, and send it on WhatsApp. Stock, expiry, udhaar and GST are all in one place.",
    points: [
      "Fast billing with barcode scan",
      "Stock, low-stock & expiry alerts",
      "Udhaar khata & daily closing",
      "GST bills & reports"
    ],
    tech: ["Works offline", "Barcode", "WhatsApp bills"],
    slides: [
      {src: "dukaan-billing.jpg", frame: "browser", domain: "Naya bill", alt: "Dukaan Manager billing screen with items, GST and total"},
      {src: "dukaan-inventory.jpg", frame: "browser", domain: "Inventory", alt: "Dukaan Manager inventory with stock, prices and expiry dates"}
    ]
  },
  {
    id: "ziclo",
    name: "Ziclo",
    kind: "Home-service booking app",
    tone: "#2563eb",
    text: "An Android & iPhone app built for a client to book solar panel cleaning and AC service. Customers book and pay in the app, and the client's team manages workers and jobs.",
    points: [
      "Customer, worker, manager & admin logins",
      "Booking with date, time & location",
      "Razorpay payments & OTP login",
      "Live map of field staff"
    ],
    tech: ["React Native", "Android & iPhone", "Hindi & English"],
    slides: [
      {src: "ziclo-splash.png", frame: "raw", alt: "Ziclo app start screen"},
      {src: "ziclo-login.png", frame: "raw", alt: "Ziclo login screen with email, OTP login and register"},
      {src: "ziclo-register.png", frame: "raw", alt: "Ziclo create account screen"}
    ]
  }
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function Slide({slide, active}) {
  const img = (
    <img src={shot(slide.src)} alt={active ? slide.alt : ""} loading="lazy" decoding="async" />
  );
  return (
    <figure className={`reel__slide reel__slide--${slide.frame} ${active ? "is-active" : ""}`} aria-hidden={!active}>
      {slide.frame === "phone" && (
        <div className="reel-phone">
          <span className="reel-phone__notch" aria-hidden="true" />
          {img}
        </div>
      )}
      {slide.frame === "browser" && (
        <div className="reel-browser">
          <span className="reel-browser__bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <em>{slide.domain}</em>
          </span>
          {img}
        </div>
      )}
      {slide.frame === "raw" && <div className="reel-raw">{img}</div>}
    </figure>
  );
}

export default function Software() {
  const [p, setP] = useState(0); // product
  const [s, setS] = useState(0); // slide within the product
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const stageRef = useRef(null);

  const product = products[p];
  const running = playing && !hovered && onScreen;

  // Only run the reel while it is on screen and the tab is visible.
  useEffect(() => {
    const node = stageRef.current;
    if (!node || !("IntersectionObserver" in window)) {
      setOnScreen(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting && !document.hidden), {threshold: 0.35});
    io.observe(node);
    const onVis = () => document.hidden && setOnScreen(false);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const go = (nextP, nextS) => {
    setP(nextP);
    setS(nextS);
  };

  // Next slide; after the last slide of a product the reel moves to the next product.
  const next = () => {
    if (s < product.slides.length - 1) go(p, s + 1);
    else go((p + 1) % products.length, 0);
  };
  const prev = () => {
    if (s > 0) go(p, s - 1);
    else {
      const pp = (p - 1 + products.length) % products.length;
      go(pp, products[pp].slides.length - 1);
    }
  };

  const onTabKey = e => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const np = (p + dir + products.length) % products.length;
    go(np, 0);
    document.getElementById(`sw-tab-${products[np].id}`)?.focus();
  };

  return (
    <section className="section section--night software" id="software" aria-labelledby="software-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--light">Software I've built</p>
          <h2 id="software-title" className="section-title">
            Real products, <em>already working</em>
          </h2>
          <p className="section-lead">
            Apps and business software I have designed and built from scratch. Press play to
            watch the demo reel, or pick a product to see its screens.
          </p>
        </Reveal>

        <div className="sw-tabs" role="tablist" aria-label="Software">
          {products.map((item, i) => (
            <button
              key={item.id}
              id={`sw-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={i === p}
              aria-controls="sw-panel"
              tabIndex={i === p ? 0 : -1}
              className={`sw-tab ${i === p ? "is-active" : ""}`}
              style={{"--tone": item.tone}}
              onClick={() => go(i, 0)}
              onKeyDown={onTabKey}
            >
              <span className="sw-tab__name">{item.name}</span>
              <span className="sw-tab__kind">{item.kind}</span>
            </button>
          ))}
        </div>

        <div
          id="sw-panel"
          role="tabpanel"
          aria-labelledby={`sw-tab-${product.id}`}
          className="reel"
          style={{"--tone": product.tone}}
        >
          <div
            ref={stageRef}
            className="reel__stage"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            aria-roledescription="carousel"
            aria-label={`${product.name} screenshots`}
          >
            <div className="reel__progress" aria-hidden="true">
              {product.slides.map((slide, i) => (
                <span key={slide.src} className={i < s ? "is-done" : ""}>
                  {i === s && (
                    <b
                      key={`${p}-${s}`}
                      style={{animationDuration: `${SLIDE_MS}ms`, animationPlayState: running ? "running" : "paused"}}
                      onAnimationEnd={next}
                    />
                  )}
                </span>
              ))}
            </div>

            <div className="reel__slides" aria-live={running ? "off" : "polite"}>
              {product.slides.map((slide, i) => (
                <Slide key={slide.src} slide={slide} active={i === s} />
              ))}
            </div>

            <div className="reel__controls">
              <button type="button" className="reel__btn" onClick={prev} aria-label="Previous screen">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="reel__btn reel__btn--play"
                onClick={() => setPlaying(v => !v)}
                aria-label={playing ? "Pause demo reel" : "Play demo reel"}
              >
                {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
                <span>{playing ? "Pause" : "Play reel"}</span>
              </button>
              <button type="button" className="reel__btn" onClick={next} aria-label="Next screen">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
            <p className="reel__count" aria-live="polite">
              {product.name} · {s + 1} / {product.slides.length}
            </p>
          </div>

          <div className="reel__info" key={product.id}>
            <p className="reel__kind">{product.kind}</p>
            <h3>{product.name}</h3>
            <p className="reel__text">{product.text}</p>
            <ul className="reel__points">
              {product.points.map(point => (
                <li key={point}>
                  <Check size={16} strokeWidth={3} aria-hidden="true" /> {point}
                </li>
              ))}
            </ul>
            <ul className="reel__tech" aria-label="Built with">
              {product.tech.map(t => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="reel__actions">
              <a
                className="btn btn--whatsapp"
                href={whatsappUrl(`Hi Sahil, I saw ${product.name} on your website. I want software like this for my business.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                I want software like this
              </a>
              {product.link && (
                <a className="link link--light" href={product.link.url} target="_blank" rel="noopener noreferrer">
                  {product.link.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
