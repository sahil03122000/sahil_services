import React from "react";
import {ArrowRight, CalendarCheck, Calculator, Eye, Star} from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import {CountUp, Words} from "../hooks/useFx";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <span className="blob blob--1" />
        <span className="blob blob--2" />
        <span className="blob blob--3" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="badge">
            <span className="badge__dot" aria-hidden="true" />
            Taking new projects this month
          </p>

          <h1 className="hero__title">
            <Words text="Turn Google searches into" />
            {["paying", "customers."].map((word, i) => (
              <React.Fragment key={word}>
                <span className="w" style={{"--i": 5 + i}}>
                  <span className="gradient-text">{word}</span>
                </span>{" "}
              </React.Fragment>
            ))}
          </h1>

          <p className="hero__lead">
            Websites, apps, SEO, ads and branding for clinics, CA firms, coaching
            centres, travel agencies and local businesses — everything you need
            to get found online and win more customers, from one person.
          </p>

          <ul className="hero__chips" aria-label="Services">
            {["Websites", "Mobile apps", "Software", "SEO", "Google & FB ads", "Logo & banners", "Social media", "Printing & merch"].map(
              (chip, i) => (
                <li key={chip} style={{"--i": i}}>
                  {chip}
                </li>
              )
            )}
          </ul>

          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href="#demo">
              <Eye size={20} aria-hidden="true" />
              See your website demo
            </a>
            <a className="btn btn--glass btn--lg" href="#pricing">
              <Calculator size={20} aria-hidden="true" />
              Check your price
            </a>
          </div>

          <ul className="hero__stats">
            <li>
              <strong>
                <CountUp to={7} delay={1300} /> days
              </strong>
              <span>to go live*</span>
            </li>
            <li>
              <strong>
                <CountUp to={100} delay={1300} />%
              </strong>
              <span>mobile-friendly</span>
            </li>
            <li>
              <strong>
                <CountUp to={24} delay={1300} /> hr
              </strong>
              <span>quote reply</span>
            </li>
          </ul>
          <p className="hero__footnote">*for a standard business website</p>
        </div>

        {/* Product-style mock of a client site with live notifications */}
        <div className="hero__visual" aria-hidden="true" data-tilt="10">
          <div className="browser">
            <div className="browser__bar">
              <span />
              <span />
              <span />
              <div className="browser__url">yourclinic.in</div>
            </div>
            <div className="browser__body">
              <div className="site-mock__nav">
                <b>CityCare Clinic</b>
                <i />
                <i />
                <i />
              </div>
              <div className="site-mock__hero">
                <div>
                  <span className="site-mock__h" />
                  <span className="site-mock__h site-mock__h--short" />
                  <span className="site-mock__p" />
                  <span className="site-mock__btn">
                    Book appointment <ArrowRight size={12} />
                  </span>
                </div>
                <div className="site-mock__img" />
              </div>
              <div className="site-mock__cards">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>

          <div className="float-card float-card--a">
            <span className="float-card__icon float-card__icon--green">
              <WhatsAppIcon size={16} />
            </span>
            <div>
              <b>New enquiry</b>
              <small>“Do you have slots today?”</small>
            </div>
          </div>

          <div className="float-card float-card--b">
            <span className="float-card__icon float-card__icon--violet">
              <CalendarCheck size={16} />
            </span>
            <div>
              <b>Appointment booked</b>
              <small>Today · 5:30 PM</small>
            </div>
          </div>

          <div className="float-card float-card--c">
            <span className="float-card__icon float-card__icon--orange">
              <Star size={16} fill="currentColor" />
            </span>
            <div>
              <b>New Google review</b>
              <small>“Booking online was so easy!”</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
