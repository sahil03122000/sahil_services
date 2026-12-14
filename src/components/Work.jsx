import React from "react";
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

function Shot({site}) {
  return (
    <a className="wk__shot" href={site.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
      <span className="wk__bar">
        <i />
        <i />
        <i />
        <em>{site.domain}</em>
      </span>
      <img src={site.image} alt="" loading="lazy" width="960" height="448" />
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
          <p className="section-lead">Real businesses, live today. Open any of them on your phone.</p>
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
