import React from "react";
import {ArrowRight, ArrowUpRight, Star} from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import {CountUp} from "../hooks/useFx";
import {whatsappUrl} from "../config";

const asset = name => `${import.meta.env.BASE_URL}assets/${name}`;

export default function Hero() {
  return (
    <section className="hx" id="top">
      <div className="container hx__inner">
        <div className="hx__copy">
          <p className="hx__pill">
            <span className="hx__dot" aria-hidden="true" />
            Taking new projects · Gurgaon &amp; Haryana
          </p>

          <h1 className="hx__title">
            Websites, apps &amp; software that bring you <span>more customers.</span>
          </h1>

          <p className="hx__lead">
            I'm Sahil, a software engineer who builds websites, apps and Google
            presence for local businesses. You talk to me directly, from the
            first call to launch day.
          </p>

          <div className="hx__actions">
            <a className="btn btn--primary btn--lg" href="#work">
              See my work <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              className="btn btn--outline btn--lg"
              href={whatsappUrl("Hi Sahil, I'd like to discuss a website for my business.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={18} /> WhatsApp me
            </a>
          </div>

          <a className="hx__soft" href="#software">
            <span>New</span> Ready software for shops &amp; restaurants, from ₹299/month
            <ArrowRight size={15} aria-hidden="true" />
          </a>

          <p className="hx__links">
            <a href="#demo">
              See a free demo of your website <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="#pricing">
              Check your price <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </p>

          <ul className="hx__stats">
            <li>
              <b><CountUp to={3} delay={300} />+ yrs</b>
              <span>as a software engineer</span>
            </li>
            <li>
              <b><CountUp to={7} delay={300} /></b>
              <span>software products built</span>
            </li>
            <li>
              <b><CountUp to={7} delay={300} /> days</b>
              <span>to a live website</span>
            </li>
          </ul>
        </div>

        {/* Real projects, not a mock-up */}
        <div className="hx__visual" aria-label="Some of my recent work">
          <figure className="hx-shot hx-shot--back">
            <span className="hx-shot__bar" aria-hidden="true"><i /><i /><i /><em>mahavarsamajateli.in</em></span>
            <img src={asset("mahavar-samaj.jpg")} alt="Mahawar Samaj Ateli website" width="960" height="448" />
          </figure>
          <figure className="hx-shot hx-shot--main">
            <span className="hx-shot__bar" aria-hidden="true"><i /><i /><i /><em>hmraca.in</em></span>
            <img src={asset("hmra.jpg")} alt="HMR & Associates website" width="960" height="448" />
          </figure>
          <figure className="hx-shot hx-shot--side">
            <span className="hx-shot__bar" aria-hidden="true"><i /><i /><i /><em>ziclo.in</em></span>
            <img src={asset("ziclo-site.jpg")} alt="Ziclo website" width="800" height="374" />
          </figure>
          <figure className="hx-phone">
            <img src={asset("software/photodundo-home.jpg")} alt="PhotoDundo app on a phone" width="480" height="1052" />
          </figure>
          <div className="hx-review">
            <span className="hx-review__stars" aria-label="5 stars">
              {[0, 1, 2, 3, 4].map(i => (
                <Star key={i} size={14} fill="currentColor" aria-hidden="true" />
              ))}
            </span>
            <p>“Beautifully and on time.”</p>
            <small>Jitesh Gupta · Mahawar Samaj</small>
          </div>
        </div>
      </div>
    </section>
  );
}
