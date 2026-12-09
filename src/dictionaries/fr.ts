import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    title: "Sourizmeknes · Excursions privées depuis Meknès, Maroc",
    description:
      "Excursions privées au départ de Meknès : la ville impériale, Volubilis et Moulay Idriss, Fès et la forêt de cèdres du Moyen Atlas. Réservez avec un guide local sur WhatsApp.",
    ogAlt: "Sourizmeknes, excursions privées depuis Meknès, Maroc",
  },
  skip: "Aller à la réservation",
  nav: { tours: "Excursions", why: "Pourquoi nous", book: "Réserver", language: "Langue" },
  placeholder: "Provisoire",
  photoPlaceholder: "Emplacement photo",
  hero: {
    label: "MEKNÈS COMMENCE ICI.",
    lines: ["Chaque route", "commence à", "Bab Mansour."],
    sub: "Excursions privées depuis Meknès vers la ville impériale, Volubilis, Fès et le Moyen Atlas. Faites défiler pour partir.",
    scroll: "Défiler",
  },
  medina: {
    watermark: "NOS EXCURSIONS",
    line: "À travers la médina, entre les lanternes et les souks endormis.",
  },
  tours: {
    heading: "Quatre chemins depuis la porte",
    from: "À partir de",
    book: "Réserver sur WhatsApp",
    items: [
      { id: "imperial", name: "Meknès impériale", duration: "Demi-journée", price: "— €", place: "Meknès" },
      { id: "volubilis", name: "Volubilis et Moulay Idriss", duration: "Journée", price: "— €", place: "Volubilis" },
      { id: "fes", name: "Journée à Fès", duration: "Journée", price: "— €", place: "Fès" },
      { id: "atlas", name: "Moyen Atlas et forêt de cèdres", duration: "Journée", price: "— €", place: "Ifrane" },
    ],
  },
  road: {
    caption: "La route de Volubilis",
    sub: "Des collines d’oliviers, des virages tranquilles et des arrêts où vous voulez.",
  },
  why: {
    left: {
      title: "Des guides nés à Meknès",
      text: "Texte provisoire : quelques mots sur vos guides et les lieux que seuls les habitants connaissent.",
    },
    right: {
      title: "Des excursions privées et flexibles",
      text: "Texte provisoire : votre groupe, votre rythme, vos arrêts. Dites-nous ce que vous voulez voir.",
    },
  },
  arrival: {
    kicker: "Volubilis",
    title: "Arrivez à l’heure dorée.",
    promises: ["Prise en charge à Meknès", "Votre rythme, vos arrêts", "Un guide qui connaît la route", "Retour avant le dîner"],
    photoLabel: "Volubilis à l’heure dorée",
  },
  booking: {
    title: "Préparez votre voyage",
    sub: "Indiquez l’excursion, la date et le nombre de voyageurs. Nous répondons sur WhatsApp ou par e-mail.",
    whatsapp: "Écrire sur WhatsApp",
    email: "Envoyer un e-mail",
    notConfigured: "Nos coordonnées WhatsApp et e-mail arrivent bientôt.",
    form: {
      name: "Votre nom",
      tour: "Excursion",
      anyTour: "Je ne sais pas encore",
      date: "Date souhaitée",
      people: "Nombre de voyageurs",
      message: "Quelque chose à nous dire ?",
      submitWhatsapp: "Envoyer sur WhatsApp",
      submitEmail: "Envoyer par e-mail",
      required: "Merci d’indiquer votre nom.",
      peopleError: "Indiquez au moins 1 voyageur.",
      intro: "Bonjour Sourizmeknes, je souhaite réserver une excursion.",
      ready: "Votre message est prêt. Relisez-le dans l’application avant de l’envoyer.",
    },
  },
  footer: { rights: "Tous droits réservés.", place: "Meknès, Maroc" },
  stops: ["Bab Mansour", "La médina", "Excursions", "La route", "Pourquoi nous", "Volubilis", "Réservation"],
  waTour: "Bonjour Sourizmeknes, je souhaite réserver l’excursion « {tour} ».",
};

export default fr;
