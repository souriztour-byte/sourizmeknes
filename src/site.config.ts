/*
  SOURIZMEKNES: all business details live in this one file.
  Fill in the real values when you have them. Anything left as "" stays a
  clearly marked placeholder on the site.

  - whatsapp: international format, digits only, no "+" or spaces.
              Example: "212612345678". While empty, "Book on WhatsApp" buttons
              scroll to the booking form instead.
  - email:    while empty, the form offers WhatsApp only (or a "coming soon" note).
  - url:      the real domain once you have one (used for SEO and share images).
  - images:   paths inside /public, e.g. "/images/volubilis.jpg". Leave "" to keep
              the drawn placeholder.
*/
export const site = {
  name: "Sourizmeknes",
  url: "https://www.sourizmeknes.com", // PLACEHOLDER domain, replace with the real one
  whatsapp: "", // e.g. "212612345678"
  email: "", // e.g. "hello@sourizmeknes.com"
  city: "Meknes",
  countryCode: "MA",
  images: {
    volubilis: "", // full-screen arrival photo, e.g. "/images/volubilis.jpg"
    tours: {
      imperial: "", // e.g. "/images/tour-imperial.jpg"
      volubilis: "",
      fes: "",
      atlas: "",
    } as Record<string, string>,
  },
};

export function whatsappLink(message: string): string | null {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
