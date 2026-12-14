import React, {useState} from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Services from "./components/Services";
import Software from "./components/Software";
import Plans from "./components/Plans";
import About from "./components/About";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFab from "./components/WhatsAppFab";
import Popup from "./components/Popup";
import Calculator from "./components/Calculator";
import DemoBuilder from "./components/DemoBuilder";

export default function App() {
  // Filled by the cost calculator so the quote form starts with the estimate.
  const [prefill, setPrefill] = useState(null);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <Software />
        <Plans />
        <About />
        <Faq />
        <Contact prefill={prefill} />
      </main>
      <Footer />
      <WhatsAppFab />

      {/* Opened from any link to #pricing / #demo */}
      <Popup id="pricing" label="Price calculator">
        <Calculator onGetQuote={setPrefill} />
      </Popup>
      <Popup id="demo" label="Free website demo">
        <DemoBuilder />
      </Popup>
    </>
  );
}
