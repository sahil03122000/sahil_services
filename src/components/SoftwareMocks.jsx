import React from "react";
import {AlarmClock, Barcode, Bot, FileText, Mic, Phone, ScanLine, Search, Send, Upload} from "lucide-react";

/* Drawn screens for products that have no screenshots on this site yet.
   They show each product's real screens and wording, rebuilt in HTML. */

function DocsChat() {
  return (
    <div className="mk mk-docs">
      <aside className="mk-docs__side">
        <b>My documents</b>
        <span className="mk-docs__upload">
          <Upload size={13} aria-hidden="true" /> Upload PDF
        </span>
        <ul>
          <li className="is-on">
            <FileText size={13} aria-hidden="true" /> GST-Rules-2026.pdf
          </li>
          <li>
            <FileText size={13} aria-hidden="true" /> Shop-Rent-Agreement.pdf
          </li>
          <li>
            <FileText size={13} aria-hidden="true" /> Staff-Policy.pdf
          </li>
        </ul>
      </aside>
      <div className="mk-docs__chat">
        <p className="mk-bubble mk-bubble--me">Rent agreement kab khatam ho raha hai?</p>
        <div className="mk-bubble mk-bubble--ai">
          <p>The agreement ends on <b>31 March 2027</b>. Rent goes up by 10% if it is renewed.</p>
          <span className="mk-source">
            <FileText size={11} aria-hidden="true" /> Shop-Rent-Agreement.pdf · page 2
          </span>
        </div>
        <p className="mk-bubble mk-bubble--me">Diwali bonus kitna hai?</p>
        <div className="mk-bubble mk-bubble--ai">
          <p>I couldn't find this in your documents, so I won't guess.</p>
        </div>
        <span className="mk-docs__input">
          Ask anything about your documents… <Send size={14} aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

function DocsSearch() {
  return (
    <div className="mk mk-docs mk-docs--list">
      <div className="mk-docs__chat">
        <span className="mk-docs__search">
          <Search size={14} aria-hidden="true" /> late fee
        </span>
        <div className="mk-bubble mk-bubble--ai">
          <p>
            A late fee of <b>₹50 per day</b> applies after the 10th of the month, up to ₹1,500.
          </p>
          <span className="mk-source">
            <FileText size={11} aria-hidden="true" /> Shop-Rent-Agreement.pdf · page 3
          </span>
          <q>“…a late payment charge of Rs. 50 per day shall apply after the 10th…”</q>
        </div>
        <div className="mk-docs__stats">
          <span>
            <b>3</b> documents
          </span>
          <span>
            <b>48</b> pages read
          </span>
          <span>
            <b>Private</b> to your team
          </span>
        </div>
      </div>
    </div>
  );
}

function MaxListen() {
  return (
    <div className="mk mk-phone mk-max">
      <span className="mk-max__orb" aria-hidden="true">
        <Mic size={34} />
      </span>
      <b className="mk-max__hey">“Hello Max”</b>
      <span className="mk-max__wave" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map(i => (
          <i key={i} style={{"--i": i}} />
        ))}
      </span>
      <p className="mk-max__hint">Sun raha hoon… bolo kya karna hai</p>
    </div>
  );
}

function MaxChat() {
  return (
    <div className="mk mk-phone mk-max mk-max--chat">
      <p className="mk-max__title">
        <Bot size={16} aria-hidden="true" /> Max
      </p>
      <p className="mk-bubble mk-bubble--me">Papa ko call karo</p>
      <div className="mk-bubble mk-bubble--ai">
        <p>Papa ko call laga raha hoon.</p>
        <span className="mk-action">
          <Phone size={12} aria-hidden="true" /> Calling Papa…
        </span>
      </div>
      <p className="mk-bubble mk-bubble--me">Kal subah 6 baje utha dena</p>
      <div className="mk-bubble mk-bubble--ai">
        <p>Ho gaya! Kal subah 6:00 ka alarm laga diya.</p>
        <span className="mk-action">
          <AlarmClock size={12} aria-hidden="true" /> Alarm · 6:00 AM
        </span>
      </div>
    </div>
  );
}

function ScanScanner() {
  return (
    <div className="mk mk-phone mk-scan">
      <p className="mk-scan__title">Scan Barcode</p>
      <div className="mk-scan__frame" aria-hidden="true">
        <Barcode size={120} strokeWidth={1.2} />
        <i className="mk-scan__line" />
      </div>
      <p className="mk-scan__hint">Align tracking barcode in the frame</p>
      <p className="mk-scan__types">Code 128 · Code 39 · ITF-14 · EAN-13 · UPC</p>
      <span className="mk-scan__btn">Can't scan? Enter manually</span>
    </div>
  );
}

function ScanToday() {
  const rows = [
    ["SF1029384756", "Redmi Note 14", "₹180"],
    ["DL7738291044", "Galaxy A35", "₹220"],
    ["EK5501928374", "iPhone 15", "₹350"],
    ["SF1029399812", "Vivo Y29", "₹160"],
    ["XB9910203345", "Oppo A79", "₹190"]
  ];
  return (
    <div className="mk mk-phone mk-scan mk-scan--list">
      <p className="mk-scan__title">Today's Entries</p>
      <div className="mk-scan__total">
        <span>Total Amount</span>
        <b>₹1,100</b>
        <small>5 entries</small>
      </div>
      <ul className="mk-scan__rows">
        {rows.map(([id, model, amt]) => (
          <li key={id}>
            <ScanLine size={14} aria-hidden="true" />
            <span>
              <b>{model}</b>
              <small>{id}</small>
            </span>
            <em>{amt}</em>
          </li>
        ))}
      </ul>
      <span className="mk-scan__btn mk-scan__btn--dark">Scan Again</span>
    </div>
  );
}

export const MOCKS = {
  "docs-chat": DocsChat,
  "docs-search": DocsSearch,
  "max-listen": MaxListen,
  "max-chat": MaxChat,
  "scan-scanner": ScanScanner,
  "scan-today": ScanToday
};
