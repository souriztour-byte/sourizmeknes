const en = {
  meta: {
    title: "Sourizmeknes · Private tours from Meknes, Morocco",
    description:
      "Private tours from Meknes: the imperial city, Volubilis and Moulay Idriss, Fes and the Middle Atlas cedar forest. Book with a local guide on WhatsApp.",
    ogAlt: "Sourizmeknes, private tours from Meknes, Morocco",
  },
  skip: "Skip to booking",
  nav: { tours: "Tours", why: "Why us", book: "Book", language: "Language" },
  placeholder: "Placeholder",
  photoPlaceholder: "Photo placeholder",
  hero: {
    label: "MEKNES BEGINS HERE.",
    lines: ["Every road", "starts at", "Bab Mansour."],
    sub: "Private tours from Meknes to the imperial city, Volubilis, Fes and the Middle Atlas. Scroll to start the trip.",
    scroll: "Scroll",
  },
  medina: {
    watermark: "OUR TOURS",
    line: "Through the medina, past the lanterns and the sleeping souks.",
  },
  tours: {
    heading: "Four ways out of the gate",
    from: "From",
    book: "Book on WhatsApp",
    items: [
      { id: "imperial", name: "Imperial Meknes", duration: "Half day", price: "€ —", place: "Meknes" },
      { id: "volubilis", name: "Volubilis & Moulay Idriss", duration: "Full day", price: "€ —", place: "Volubilis" },
      { id: "fes", name: "Fes day trip", duration: "Full day", price: "€ —", place: "Fes" },
      { id: "atlas", name: "Middle Atlas & cedar forest", duration: "Full day", price: "€ —", place: "Ifrane" },
    ],
  },
  road: {
    caption: "The road to Volubilis",
    sub: "Olive hills, slow bends and a stop wherever you like.",
  },
  why: {
    left: {
      title: "Local guides, born in Meknes",
      text: "Placeholder: a few words about who guides the tours and the places only locals know.",
    },
    right: {
      title: "Private, flexible tours",
      text: "Placeholder: just your group, your pace and your stops. Tell us what you want to see.",
    },
  },
  arrival: {
    kicker: "Volubilis",
    title: "Arrive at golden hour.",
    promises: ["Pick-up in Meknes", "Your pace, your stops", "A guide who knows the way", "Back before dinner"],
    photoLabel: "Volubilis at golden hour",
  },
  booking: {
    title: "Plan your trip",
    sub: "Tell us the tour, the date and how many you are. We reply on WhatsApp or by email.",
    whatsapp: "Chat on WhatsApp",
    email: "Send an email",
    notConfigured: "WhatsApp and email details are coming soon.",
    form: {
      name: "Your name",
      tour: "Tour",
      anyTour: "Not sure yet",
      date: "Preferred date",
      people: "Number of travellers",
      message: "Anything we should know?",
      submitWhatsapp: "Send on WhatsApp",
      submitEmail: "Send by email",
      required: "Please enter your name.",
      peopleError: "Please enter at least 1 traveller.",
      intro: "Hello Sourizmeknes, I would like to book a tour.",
      ready: "Your message is ready. Review it in the app before sending.",
    },
  },
  footer: { rights: "All rights reserved.", place: "Meknes, Morocco" },
  stops: ["Bab Mansour", "The medina", "Tours", "The road", "Why us", "Volubilis", "Booking"],
  waTour: "Hello Sourizmeknes, I would like to book the tour “{tour}”.",
};

export default en;
export type Dictionary = typeof en;
