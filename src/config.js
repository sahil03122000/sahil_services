/* =========================================================================
   Site settings — edit these.
   ========================================================================= */

export const CONTACT = {
  name: "Sahil Gupta",
  // WhatsApp / phone number with country code, digits only.
  phone: "917027098656",
  email: "sahil84330@gmail.com",
  // Enquiries from the quote form are emailed to `email` above.
  // With no key they go through FormSubmit (formsubmit.co): the FIRST enquiry
  // sends an activation email to `email` — open it and click "Activate Form"
  // once. Optional: paste a free key from https://web3forms.com here to use
  // Web3Forms instead. Either way the key/email is safe to publish.
  web3formsKey: "219f0eaf-32dd-44ee-bca4-98290c74d147",
  // Your photo for the About section: put the file in public/assets/ and
  // write its name here, e.g. "sahil.jpg". Leave empty to show initials.
  photo: "sahil.jpg",
  portfolio: "https://sahilgupta03.github.io/sahil_portfolio/",
  linkedin: "https://www.linkedin.com/in/sahil-gupta-169759190"
};

export const whatsappUrl = (message = "") =>
  `https://wa.me/${CONTACT.phone}` +
  (message ? `?text=${encodeURIComponent(message)}` : "");

export const prettyPhone = () => {
  const local = CONTACT.phone.replace(/^91/, "");
  return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
};

/* =========================================================================
   Cost calculator prices (₹). These are starting estimates shown to
   visitors — change them to match what you actually charge.
   ========================================================================= */

export const PRICING = {
  projects: [
    {
      id: "website",
      label: "Business website",
      hint: "The ₹9,999 Complete Website package: up to 5 pages, domain, hosting, SEO & Google listing",
      // Same as PLANS.packages "Complete Website": a fixed price, not a range.
      base: 9999,
      fixed: true,
      includedPages: 5,
      // Add-ons that are already part of this package (hidden in the list).
      includes: ["seo", "gbp", "whatsapp", "domain"],
      pages: true,
      days: "7–10 days"
    },
    {
      id: "booking",
      label: "Website + online booking",
      hint: "Customers book appointments, slots or rides online",
      base: 20000,
      includedPages: 5,
      pages: true,
      days: "2–3 weeks"
    },
    {
      id: "store",
      label: "Online store",
      hint: "Sell products with cart, UPI & card payments",
      base: 25000,
      includedPages: 5,
      pages: true,
      days: "3–4 weeks"
    },
    {
      id: "app",
      label: "Mobile app",
      hint: "Android & iPhone app for your customers",
      base: 50000,
      pages: false,
      days: "5–8 weeks"
    },
    {
      id: "software",
      label: "Custom software / dashboard",
      hint: "Manage customers, staff, stock or reports",
      base: 35000,
      pages: false,
      days: "4–6 weeks"
    },
    {
      id: "none",
      label: "Only branding / marketing",
      hint: "No website — just logo, banners, posts, SEO or ads",
      base: 0,
      pages: false,
      noSite: true,
      days: "starts in 2–3 days"
    }
  ],
  perExtraPage: 1000,
  maxPages: 20,
  // One-time add-ons. `siteOnly` ones are hidden for "Only branding / marketing".
  features: [
    {id: "payments", label: "Online payments (UPI / cards)", price: 5000, siteOnly: true},
    {id: "admin", label: "Admin panel to edit content yourself", price: 6000, siteOnly: true},
    {id: "seo", label: "SEO setup (rank on Google)", price: 3000},
    {id: "gbp", label: "Google Business Profile setup", price: 1500},
    {id: "whatsapp", label: "WhatsApp Business setup", price: 1000},
    {id: "bilingual", label: "Hindi + English (two languages)", price: 4000, siteOnly: true},
    {id: "blog", label: "Blog / news & updates section", price: 3000, siteOnly: true},
    {id: "logo", label: "Logo & brand kit", price: 2500},
    {id: "banners", label: "Banner / poster designs (set of 3)", price: 1500},
    {id: "domain", label: "Domain, hosting & business email (1st year)", price: 3000}
  ],
  // Monthly services, shown separately from the one-time price.
  monthly: [
    {id: "seoMonthly", label: "SEO — monthly ranking work", price: 3000},
    {id: "social", label: "Social media posts (12 per month)", price: 4000},
    {
      id: "ads",
      label: "Google / Facebook ads management",
      price: 5000,
      note: "Ad budget is paid directly to Google / Meta"
    },
    {id: "maintenance", label: "Maintenance & updates", price: 1000}
  ],
  // Always included at no extra cost.
  included: [
    "Mobile-friendly design",
    "WhatsApp & call buttons",
    "Enquiry form",
    "SSL (https) security"
  ],
  design: [
    {id: "clean", label: "Clean & simple", multiplier: 1},
    {id: "premium", label: "Premium custom design", multiplier: 1.3}
  ],
  speed: [
    {id: "standard", label: "Standard timeline", multiplier: 1},
    {id: "urgent", label: "Urgent (faster delivery)", multiplier: 1.25}
  ],
  // Shown as a range: estimate × low … estimate × high.
  rangeLow: 0.9,
  rangeHigh: 1.15
};

/* Plans section — two ways to get a website, then optional care plans.
   Shown above the calculator; bigger custom projects still use the calculator.
   `offer` is an optional intro price shown before the regular `price`. */
export const PLANS = {
  packages: [
    {
      id: "complete",
      name: "Complete Website",
      tag: "Pay once",
      for: "Everything to get your business online — one payment",
      price: 9999,
      priceNote: "50% advance, 50% when your website goes live",
      popular: true,
      features: [
        "Website up to 5 pages",
        "Domain (.in / .com) for 1 year, in your name",
        "Hosting & SSL (https) for 1 year",
        "SEO setup + Google Business Profile (Maps)",
        "WhatsApp, call buttons & enquiry form",
        "3 months of free support"
      ]
    },
    {
      id: "starter",
      name: "Starter",
      tag: "Pay monthly",
      for: "For small shops that don't want a big payment upfront",
      offer: {price: 999, months: 3},
      price: 499,
      priceNote: "minimum 12 months, then cancel anytime",
      features: [
        "1-page website with all your details",
        ".in domain registered in your name",
        "Hosting & SSL (https) included",
        "WhatsApp & call buttons",
        "Shown on Google Maps",
        "2 small changes every month"
      ]
    }
  ],
  // Monthly support after the 3 free months (or an upgrade for Starter).
  care: [
    {
      id: "basic",
      name: "Basic Care",
      price: 499,
      features: ["2 small changes a month", "Backups & security updates", "Website kept running smoothly"]
    },
    {
      id: "growth",
      name: "Growth Care",
      price: 1499,
      popular: true,
      features: ["Everything in Basic", "Monthly local SEO work", "4 Google Business posts a month", "Monthly report of calls & visits"]
    },
    {
      id: "pro",
      name: "Pro Care",
      price: 3999,
      features: ["Everything in Growth", "12 social media posts a month", "2 banner / poster designs a month", "Same-day changes"]
    }
  ],
  // Price of a one-off change for sites without a care plan.
  perChange: "₹300–500",
  renewal: "₹2,500–3,000 a year",
  terms: [
    "Domain always in your name",
    "No hidden charges",
    "Care plans are optional"
  ]
};

/* Minimum order quantities for printing — shown on the Print services, the
   merchandise demo and the FAQ. Confirm these with your print partner. */
export const MIN_ORDER = {
  item: 15, // t-shirts, hoodies, mugs, caps, bottles, ID cards… (per item)
  cards: 500, // visiting cards
  pamphlets: 1000 // pamphlets, flyers, brochures
};

export const minLabel = kind =>
  kind === "none"
    ? "No minimum"
    : kind === "cards"
      ? `Min. ${MIN_ORDER.cards} cards`
      : kind === "pamphlets"
        ? `Min. ${MIN_ORDER.pamphlets.toLocaleString("en-IN")} pcs`
        : `Min. ${MIN_ORDER.item} pcs per item`;

/* Real client reviews, shown after Recent work. Add only words a client has
   approved: {quote: "...", translation: "optional English", name: "Client name",
   business: "Business"}. Drafts awaiting approval live in drafts/ (not published). */
export const CLIENT_REVIEWS = [
  {
    // Approved by Jitesh Gupta.
    quote: "हमारे समाज के लिए वेबसाइट बनवाना एक सपना था, जिसे साहिल ने समय पर और बहुत खूबसूरती से पूरा किया। अब हमारे कार्यक्रम, समाज की उपलब्धियाँ और यादगार पल सब एक ही जगह पर हैं — हिंदी और अंग्रेज़ी दोनों में। समाज के हर सदस्य ने इसकी तारीफ़ की। धन्यवाद साहिल!",
    translation: "Having a website for our samaj was a dream, and Sahil made it happen — beautifully and on time. Our events, achievements and memorable moments are now in one place, in both Hindi and English. Every member of our community has praised it. Thank you, Sahil!",
    name: "Jitesh Gupta",
    business: "Former Pradhan, Mahawar Samaj Ateli"
  }
];

// Lowest price for a calculator item, used for "from ₹…" labels.
export const priceOf = id => {
  const all = [...PRICING.projects.map(p => ({id: p.id, price: p.base})), ...PRICING.features, ...PRICING.monthly];
  return all.find(item => item.id === id)?.price;
};
