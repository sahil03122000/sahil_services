import React from "react";
import {Clock, Mail, MapPin, Phone} from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import {CONTACT, prettyPhone, whatsappUrl} from "../config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#top" className="brand brand--footer" aria-label="Back to top">
          <span className="brand__mark" aria-hidden="true">SG</span>
          <span className="brand__text">
            <span className="brand__name">Sahil Gupta</span>
            <span className="brand__tag">Websites · Apps · Marketing</span>
          </span>
        </a>
        <ul className="footer__contact">
          <li>
            <a href={whatsappUrl("Hi Sahil, I'd like to discuss my business.")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={16} /> WhatsApp {prettyPhone()}
            </a>
          </li>
          <li>
            <a href={`tel:+${CONTACT.phone}`}>
              <Phone size={16} aria-hidden="true" /> Call {prettyPhone()}
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}`}>
              <Mail size={16} aria-hidden="true" /> {CONTACT.email}
            </a>
          </li>
          <li>
            <MapPin size={16} aria-hidden="true" /> Gurgaon, Haryana · meets in Rewari, Narnaul, Mahendergarh &amp; Ateli
          </li>
          <li>
            <Clock size={16} aria-hidden="true" /> Mon–Sat, 10 am – 8 pm
          </li>
        </ul>
        <nav className="footer__links" aria-label="Footer">
          <a href="#services">Services</a>
          <a href="#pricing">Price calculator</a>
          <a href="#demo">Free demo</a>
          <a href="#work">Work</a>
          <a href="#software">Software</a>
          <a href="#plans">Pricing</a>
          <a href={CONTACT.portfolio} target="_blank" rel="noopener noreferrer">Developer portfolio</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
        <p className="footer__copy">© {new Date().getFullYear()} Sahil Gupta. Gurgaon, Haryana.</p>
      </div>
    </footer>
  );
}
