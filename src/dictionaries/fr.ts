const fr = {
  meta: {
    title: "Souriz Meknès · Transport de colis Maroc, France, Espagne",
    description:
      "Envoyez vos colis entre le Maroc, la France et l’Espagne, dans les deux sens. Déposez-les en agence, le destinataire est prévenu à l’arrivée. Devis sur WhatsApp.",
    ogAlt: "Souriz Meknès, transport de colis entre le Maroc et l’Europe",
  },
  skip: "Aller au devis",
  nav: { tours: "Agences", why: "Comment ça marche", book: "Devis", language: "Langue" },
  placeholder: "Provisoire",
  photoPlaceholder: "Emplacement photo",
  hero: {
    label: "MEKNÈS · DÉPART",
    lines: ["Vos colis,", "du Maroc", "à l’Europe."],
    sub: "Déposez votre colis dans l’une de nos agences. On prévient le destinataire dès son arrivée en France ou en Espagne, et il le récupère en agence.",
    scroll: "Défiler",
  },
  medina: {
    watermark: "NOS AGENCES",
    line: "De nuit, direction Tanger Med et le détroit.",
  },
  tours: {
    heading: "Déposez et récupérez près de chez vous",
    citiesLabel: "Agences",
    note: "Adresses et horaires à venir",
    book: "Devis sur WhatsApp",
    items: [
      { id: "maroc", name: "Maroc", cities: "Meknès · Tanger", place: "Maroc" },
      { id: "france", name: "France", cities: "Paris · Lyon", place: "France" },
      { id: "espagne", name: "Espagne", cities: "Madrid · Barcelone", place: "Espagne" },
      { id: "partenaires", name: "Partenaires", cities: "Allemagne · Pays-Bas · Italie", place: "Europe" },
    ],
  },
  road: {
    caption: "À travers l’Espagne, jusqu’en France",
    sub: "Maroc ⇄ France, Maroc ⇄ Espagne. Dans les deux sens.",
  },
  why: {
    left: {
      tag: "Étape 1",
      title: "Déposez votre colis en agence",
      text: "Apportez votre colis dans l’agence la plus proche. On le pèse et on vous donne le prix.",
    },
    right: {
      tag: "Étape 2",
      title: "Le destinataire le récupère",
      text: "Dès que le colis arrive, on prévient le destinataire. Il passe le retirer à l’agence pendant les horaires d’ouverture.",
    },
  },
  arrival: {
    kicker: "France · Espagne",
    title: "Arrivé à destination.",
    promises: ["Dépôt en agence", "Destinataire prévenu à l’arrivée", "Retrait en agence", "Dans les deux sens"],
    photoLabel: "votre agence à l’arrivée",
  },
  booking: {
    title: "Combien coûte mon envoi ?",
    sub: "Dites-nous d’où part le colis, où il va et son poids. On vous répond sur WhatsApp avec le prix exact.",
    whatsapp: "Écrire sur WhatsApp",
    email: "Envoyer un e-mail",
    notConfigured: "Notre numéro WhatsApp arrive bientôt.",
    form: {
      from: "Ville de départ",
      to: "Ville de destination",
      weight: "Poids estimé (kg)",
      swap: "Inverser départ et destination",
      submit: "Demander un devis sur WhatsApp",
      cityError: "Indiquez les deux villes.",
      weightError: "Indiquez un poids supérieur à 0.",
      template: "Bonjour, je souhaite un devis pour un colis de {from} à {to}, d’environ {kg} kg. Merci !",
      ready: "Votre message est prêt. Relisez-le dans WhatsApp avant de l’envoyer.",
      fromPlaceholder: "ex. Meknès",
      toPlaceholder: "ex. Paris",
    },
  },
  footer: { rights: "Transport de colis entre le Maroc, la France et l’Espagne.", place: "Meknès, Maroc" },
  stops: ["Meknès", "Tanger Med", "Agences", "La route", "Comment ça marche", "Arrivée", "Devis"],
  waTour: "Bonjour, je souhaite un devis pour un colis (agences : {tour}).",
};

export default fr;
export type Dictionary = typeof fr;
