import type { Dictionary } from "./fr";

const en: Dictionary = {
  meta: {
    title: "Souriz Meknès · Parcel transport Morocco, France, Spain",
    description:
      "Send parcels between Morocco, France and Spain, in both directions. Drop them off at an agency and we tell the recipient when they arrive. Quotes on WhatsApp.",
    ogAlt: "Souriz Meknès, parcel transport between Morocco and Europe",
  },
  skip: "Skip to quote",
  nav: { tours: "Agencies", why: "How it works", book: "Quote", language: "Language" },
  placeholder: "Placeholder",
  photoPlaceholder: "Photo placeholder",
  hero: {
    label: "MEKNÈS · DEPARTURE",
    lines: ["Your parcels,", "from Morocco", "to Europe."],
    sub: "Drop your parcel off at one of our agencies. We tell the recipient as soon as it arrives in France or Spain, and they collect it at the agency.",
    scroll: "Scroll",
  },
  medina: {
    watermark: "OUR AGENCIES",
    line: "By night, heading for Tanger Med and the Strait.",
  },
  tours: {
    heading: "Drop off and collect near you",
    citiesLabel: "Agencies",
    note: "Addresses and opening hours coming soon",
    book: "Quote on WhatsApp",
    items: [
      { id: "maroc", name: "Morocco", cities: "Meknès · Tangier", place: "Morocco" },
      { id: "france", name: "France", cities: "Paris · Lyon", place: "France" },
      { id: "espagne", name: "Spain", cities: "Madrid · Barcelona", place: "Spain" },
      { id: "partenaires", name: "Partners", cities: "Germany · Netherlands · Italy", place: "Europe" },
    ],
  },
  road: {
    caption: "Through Spain, all the way to France",
    sub: "Morocco ⇄ France, Morocco ⇄ Spain. In both directions.",
  },
  why: {
    left: {
      tag: "Step 1",
      title: "Drop your parcel off at an agency",
      text: "Bring your parcel to the nearest agency. We weigh it and tell you the price.",
    },
    right: {
      tag: "Step 2",
      title: "The recipient collects it",
      text: "As soon as the parcel arrives, we tell the recipient. They collect it at the agency during opening hours.",
    },
  },
  arrival: {
    kicker: "France · Spain",
    title: "Delivered to the agency.",
    promises: ["Agency drop-off", "Recipient told on arrival", "Agency pick-up", "Both directions"],
    photoLabel: "your destination agency",
  },
  booking: {
    title: "How much does my parcel cost?",
    sub: "Tell us where the parcel leaves from, where it goes and how much it weighs. We reply on WhatsApp with the exact price.",
    whatsapp: "Chat on WhatsApp",
    email: "Send an email",
    notConfigured: "Our WhatsApp number is coming soon.",
    form: {
      from: "From (city)",
      to: "To (city)",
      weight: "Estimated weight (kg)",
      swap: "Swap departure and destination",
      submit: "Get a quote on WhatsApp",
      cityError: "Please enter both cities.",
      weightError: "Please enter a weight above 0.",
      template: "Hello, I would like a quote for a parcel from {from} to {to}, about {kg} kg. Thank you!",
      ready: "Your message is ready. Review it in WhatsApp before sending.",
      fromPlaceholder: "e.g. Meknès",
      toPlaceholder: "e.g. Paris",
    },
  },
  footer: { rights: "Parcel transport between Morocco, France and Spain.", place: "Meknès, Morocco" },
  stops: ["Meknès", "Tanger Med", "Agencies", "The road", "How it works", "Arrival", "Quote"],
  waTour: "Hello, I would like a quote for a parcel (agencies: {tour}).",
};

export default en;
