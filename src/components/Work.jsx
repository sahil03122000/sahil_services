import React, {useEffect, useRef, useState} from "react";
import {ArrowUpRight} from "lucide-react";
import {Reveal} from "../hooks/useReveal";

const asset = name => `${import.meta.env.BASE_URL}assets/${name}`;

const sites = [
  {
    name: "HMR & Associates",
    kind: "Advisory & CA firm",
    text: "A professional website for an advisory and compliance firm, delivered end to end, from the first discussion to going live.",
    image: asset("hmra.jpg"),
    url: "https://hmraca.in/",
    domain: "hmraca.in",
    tags: ["Business website", "SEO", "Enquiry form"]
  },
  {
    name: "Mahawar Samaj, Ateli",
    kind: "Community website",
    text: "Events, news and a photo gallery for the community, in Hindi and English, fast on any phone.",
    image: asset("mahavar-samaj.jpg"),
    url: "https://mahavarsamajateli.in/",
    domain: "mahavarsamajateli.in",
    live: true,
    tags: ["Hindi & English", "Gallery"]
  },
  {
    name: "Ziclo",
    kind: "Home-service brand",
    text: "The website for Ziclo's solar panel cleaning and AC service app: how booking works, FAQs and contact.",
    image: asset("ziclo-site.jpg"),
    url: "https://ziclo.in/",
    domain: "ziclo.in",
    tags: ["App website", "Mobile-first"]
  }
];

// Width the live preview is drawn at before it is scaled down to the card.
const DESKTOP_W = 1280;

/* The client's real site, shown live in a scaled-down frame, so the card
   always matches the site as it is today. The saved screenshot shows until
   the frame has loaded, and stays for sites that refuse to be framed. */
function LivePreview({site}) {
  const boxRef = useRef(null);
  const [scale, setScale] = useState(0);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / DESKTOP_W));
    ro.observe(box);
    // Load the site only when the card is close to the screen.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true);
        io.disconnect();
      }
    }, {rootMargin: "400px 0px"});
    io.observe(box);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <span ref={boxRef} className={`wk__live ${loaded ? "is-loaded" : ""}`}>
      <img src={site.image} alt="" loading="lazy" width="960" height="448" />
      {near && scale > 0 && (
        <iframe
          src={site.url}
          title={`${site.name} website, live`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin"
          // Give the site a moment to draw its first screen before swapping.
          onLoad={() => setTimeout(() => setLoaded(true), 2500)}
          style={{width: DESKTOP_W, height: DESKTOP_W * (448 / 960), transform: `scale(${scale})`}}
        />
      )}
      {site.live && (
        <span className="wk__badge" aria-hidden="true">
          <i /> Live
        </span>
      )}
    </span>
  );
}

function Shot({site}) {
  return (
    <a className="wk__shot" href={site.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
      <span className="wk__bar">
        <i />
        <i />
        <i />
        <em>{site.domain}</em>
      </span>
      {site.live ? <LivePreview site={site} /> : <img src={site.image} alt="" loading="lazy" width="960" height="448" />}
    </a>
  );
}

export default function Work() {
  return (
    <section className="section wk" id="work" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="section-head wk__head">
          <p className="eyebrow">Recent work</p>
          <h2 id="work-title" className="section-title">
            Websites I've built <em>for clients</em>
          </h2>
          <p className="section-lead">Real businesses, live today. The previews marked Live show each site as it is right now.</p>
        </Reveal>

        <div className="wk__grid">
          {sites.map((site, i) => (
            <Reveal as="article" key={site.name} className={`wk__card ${i === 0 ? "wk__card--feature" : ""}`} delay={i * 90}>
              <Shot site={site} />
              <div className="wk__body">
                <p className="wk__kind">{site.kind}</p>
                <h3>{site.name}</h3>
                <p className="wk__text">{site.text}</p>
                <ul className="wk__tags">
                  {site.tags.map(t => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <a className="wk__link" href={site.url} target="_blank" rel="noopener noreferrer">
                  Visit {site.domain} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
