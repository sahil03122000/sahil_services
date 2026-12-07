import React, {useState} from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import Plans from "./components/Plans";
import Calculator from "./components/Calculator";
import DemoBuilder from "./components/DemoBuilder";
import Software from "./components/Software";
import Work from "./components/Work";
import ClientReviews from "./components/ClientReviews";
import About from "./components/About";
import Process from "./components/Process";
import Why from "./components/Why";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";
import WhatsAppFab from "./components/WhatsAppFab";
import {FxLayers, useFx} from "./hooks/useFx";

export default function App() {
  useFx();
  // Filled by the cost calculator so the quote form starts with the estimate.
  const [prefill, setPrefill] = useState(null);

  return (
    <>
      <FxLayers />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        <DemoBuilder />
        <Plans />
        <Calculator onGetQuote={setPrefill} />
        <Software />
        <Work />
        <ClientReviews />
        <About />
        <Process />
        <Why />
        <Faq />
        <CtaBanner />
        <Contact prefill={prefill} />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
