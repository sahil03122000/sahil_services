import React, {useEffect, useRef, useState} from "react";
import {Check, ChevronLeft, ChevronRight, Pause, Play} from "lucide-react";
import {MOCKS} from "./SoftwareMocks";
import {whatsappUrl} from "../config";
import {Reveal} from "../hooks/useReveal";

const shot = name => `${import.meta.env.BASE_URL}assets/software/${name}`;

// How long each screenshot stays on screen in the demo reel (ms).
const SLIDE_MS = 4000;

/* Software built so far, each offered on a monthly plan (`price`).
   A slide is a screenshot (`src`) or a drawn screen (`mock`, see SoftwareMocks).
   `frame`: "phone" draws a phone around it, "browser" a browser window,
   "raw" shows the image as it is (it already has its own frame).
   No product links to its live app. */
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
    tech: ["Face match", "UPI payments", "Works on any phone"],
    price: {amount: "₹1,999", per: "/month", note: "or ₹1,499 for a single event"},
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
    tech: ["Live orders", "UPI & cash", "Many branches"],
    price: {amount: "₹999", per: "/month", note: "per restaurant, all screens included"},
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
    price: {amount: "₹499", per: "/month", note: "per shop, unlimited bills"},
    slides: [
      {src: "dukaan-billing.jpg", frame: "browser", domain: "Naya bill", alt: "Dukaan Manager billing screen with items, GST and total"},
      {src: "dukaan-inventory.jpg", frame: "browser", domain: "Inventory", alt: "Dukaan Manager inventory with stock, prices and expiry dates"}
    ]
  },
  {
    id: "docs",
    name: "Chat with Documents",
    kind: "AI for your files",
    tone: "#7c3aed",
    text: "Upload your PDFs (rules, agreements, price lists, manuals) and ask questions in Hindi or English. Every answer shows the file and page it came from, and if the answer is not in your documents it says so instead of guessing.",
    points: [
      "Answers with file & page shown",
      "Never makes up an answer",
      "Hindi & English questions",
      "Private login for your team"
    ],
    tech: ["AI answers", "PDF upload", "Team logins"],
    price: {amount: "₹799", per: "/month", note: "for your team, up to 100 documents"},
    slides: [
      {mock: "docs-chat", frame: "browser", domain: "Chat with your documents", alt: "Chat with Documents: an answer about a rent agreement with the page it came from"},
      {mock: "docs-search", frame: "browser", domain: "Search", alt: "Chat with Documents: a search answer quoting the exact line from the PDF"}
    ]
  },
  {
    id: "scaniq",
    name: "ScanIQ",
    kind: "Parcel scan & daily entries",
    tone: "#0e7490",
    text: "A phone app for parcel, courier and repair counters. Scan the tracking barcode, pick the model, enter the amount, and the day's entries and total are ready. Search any old entry by tracking ID.",
    points: [
      "Scans all common barcodes",
      "Today's entries & total amount",
      "Search history by tracking ID",
      "Manual entry if a code won't scan"
    ],
    tech: ["Android & iPhone", "Barcode scan", "Daily totals"],
    price: {amount: "₹399", per: "/month", note: "per counter, unlimited scans"},
    slides: [
      {mock: "scan-scanner", frame: "phone", alt: "ScanIQ barcode scanner screen"},
      {mock: "scan-today", frame: "phone", alt: "ScanIQ today's entries with models, tracking IDs and total amount"}
    ]
  },
  {
    id: "max",
    name: "Max",
    kind: "Hinglish voice assistant",
    tone: "#c2410c",
    text: "Say \u201cHello Max\u201d and talk in Hinglish. Max makes calls, sets alarms, plays songs on YouTube and remembers what you tell it, all hands-free on an Android phone.",
    points: [
      "Wakes up on \u201cHello Max\u201d",
      "Calls, SMS, alarms & YouTube",
      "Remembers what you tell it",
      "Natural Hindi-English voice"
    ],
    tech: ["Android", "Voice", "AI memory"],
    price: {amount: "₹299", per: "/month", note: "per phone"},
    slides: [
      {mock: "max-listen", frame: "phone", alt: "Max listening after Hello Max"},
      {mock: "max-chat", frame: "phone", alt: "Max placing a call to Papa and setting a 6 AM alarm"}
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
    tech: ["Android & iPhone", "Payments", "Hindi & English"],
    price: {amount: "₹2,999", per: "/month", note: "your own booking app like this, from"},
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
  const Mock = slide.mock && MOCKS[slide.mock];
  const img = Mock ? (
    <div className="reel-mock" role="img" aria-label={active ? slide.alt : undefined}>
      <Mock />
    </div>
  ) : (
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
            Apps and business software I have designed and built. Use any of them for your
            business on a simple monthly plan: free setup and the first 7 days free.
          </p>
        </Reveal>

        <p className="sw-hint">{products.length} products · tap one to see it</p>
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
              <span className="sw-tab__price">
                {item.price.amount}
                {item.price.per}
              </span>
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
                <span key={slide.src || slide.mock} className={i < s ? "is-done" : ""}>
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
                <Slide key={slide.src || slide.mock} slide={slide} active={i === s} />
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
            <div className="reel__price">
              <p>
                <b>{product.price.amount}</b>
                <span>{product.price.per}</span>
              </p>
              <small>{product.price.note}</small>
              <ul>
                <li>7 days free</li>
                <li>Free setup</li>
                <li>Updates included</li>
              </ul>
            </div>
            <div className="reel__actions">
              <a
                className="btn btn--whatsapp"
                href={whatsappUrl(`Hi Sahil, I saw ${product.name} on your website. I'd like to start the 7-day free trial (${product.price.amount}${product.price.per}).`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start 7-day free trial
              </a>
              <a
                className="link link--light"
                href={whatsappUrl(`Hi Sahil, can you show me a demo of ${product.name}?`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask for a live demo
              </a>
            </div>
          </div>
        </div>

        <Reveal className="sw-terms">
          <h3>How the monthly plans work</h3>
          <ul>
            <li>
              <b>7 days free.</b> I set it up for you at no cost. Pay only if you want to keep it.
            </li>
            <li>
              <b>Pay monthly by UPI.</b> Minimum 3 months, then cancel anytime with a WhatsApp message.
            </li>
            <li>
              <b>Your data is yours.</b> Bills, entries and documents stay private, and you get a full
              export (Excel / PDF) whenever you ask or if you cancel.
            </li>
            <li>
              <b>Updates & support included.</b> Fixes and new features at no extra cost. Your own
              logo and name on request.
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
