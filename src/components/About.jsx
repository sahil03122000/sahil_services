import React from "react";
import {BadgeCheck, GraduationCap, MapPin, MessageCircleHeart, Quote} from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import {CLIENT_REVIEWS, CONTACT, whatsappUrl} from "../config";
import {Reveal} from "../hooks/useReveal";

const facts = [
  {Icon: BadgeCheck, title: "3+ years as a software engineer", text: "I build large, live systems used by thousands of people every day."},
  {Icon: MessageCircleHeart, title: "You talk to me directly", text: "No sales team or middlemen. The person you talk to builds your project."},
  {Icon: MapPin, title: "Based in Gurgaon", text: "Happy to meet in Gurgaon, Rewari, Narnaul, Mahendergarh and Ateli."},
  {Icon: GraduationCap, title: "B.Tech, Computer Science", text: "Studied in Ateli and Mahendergarh, so I know local businesses here."}
];

const photoSrc = CONTACT.photo ? `${import.meta.env.BASE_URL}assets/${CONTACT.photo}` : null;

export default function About() {
  const review = CLIENT_REVIEWS[0];
  return (
    <section className="section ab" id="about" aria-labelledby="about-title">
      <div className="container ab__grid">
        <Reveal className="ab__photo">
          {photoSrc ? (
            <img src={photoSrc} alt={`${CONTACT.name}, web & app developer`} width="480" height="560" loading="lazy" />
          ) : (
            <div className="about__avatar" role="img" aria-label={CONTACT.name}>
              <span>SG</span>
            </div>
          )}
          <p className="ab__badge">
            <span className="ab__badge-dot" aria-hidden="true" /> Replies within 24 hours
          </p>
        </Reveal>

        <Reveal className="ab__copy" delay={100}>
          <p className="eyebrow">About me</p>
          <h2 id="about-title" className="section-title">
            Hi, I'm Sahil. <em>Your tech partner.</em>
          </h2>
          <p className="ab__lead">
            I'm a professional software engineer who also helps local businesses
            get online. Your first website, a booking system, an app, or getting
            found on Google: I handle it end to end and explain everything in
            simple words, in Hindi or English.
          </p>

          <ul className="ab__facts">
            {facts.map(({Icon, title, text}) => (
              <li key={title}>
                <Icon size={20} aria-hidden="true" />
                <span>
                  <b>{title}</b>
                  <small>{text}</small>
                </span>
              </li>
            ))}
          </ul>

          <a
            className="btn btn--whatsapp"
            href={whatsappUrl("Hi Sahil, I'd like to talk about my business.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} /> Talk to me on WhatsApp
          </a>
        </Reveal>

        {review && (
          <Reveal as="figure" className="ab__review" delay={150}>
            <Quote size={26} aria-hidden="true" />
            <blockquote lang="hi">{review.quote}</blockquote>
            {review.translation && <p className="ab__translation">{review.translation}</p>}
            <figcaption>
              <span className="ab__avatar" aria-hidden="true">
                {review.name
                  .split(" ")
                  .map(w => w[0])
                  .join("")}
              </span>
              <span>
                <b>{review.name}</b>
                <small>{review.business}</small>
              </span>
            </figcaption>
          </Reveal>
        )}
      </div>
    </section>
  );
}
