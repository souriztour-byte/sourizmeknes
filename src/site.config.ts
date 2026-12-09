/*
  SOURIZ MEKNÈS: all business details live in this one file.
  Fill in the real values when you have them. Anything left as "" stays a
  clearly marked placeholder on the site.

  - whatsapp: international format, digits only, no "+" or spaces.
              Example: "212612345678". While empty, quote buttons scroll to the
              quote form and the form explains the number is coming soon.
  - email:    optional contact email.
  - url:      the real domain once you have one (used for SEO and share images).
  - images:   paths inside /public, e.g. "/images/agence-paris.jpg". Leave "" to keep
              the drawn placeholder.
  - Agency cities and texts are in src/dictionaries/fr.ts, en.ts and ar.ts.
*/
export const site = {
  name: "Souriz Meknès",
  url: "https://www.sourizmeknes.com", // PLACEHOLDER domain, replace with the real one
  whatsapp: "", // e.g. "212612345678"
  email: "", // e.g. "contact@sourizmeknes.com"
  city: "Meknès",
  countryCode: "MA",
  images: {
    arrival: "", // full-screen arrival photo, e.g. "/images/agence-france.jpg"
    agencies: {
      maroc: "", // e.g. "/images/agence-meknes.jpg"
      france: "",
      espagne: "",
      partenaires: "",
    } as Record<string, string>,
  },
};

export function whatsappLink(message: string): string | null {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
