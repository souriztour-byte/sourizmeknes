import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Story from "@/components/Story";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { site } from "@/site.config";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const provider = {
    "@type": "TravelAgency",
    name: site.name,
    url: `${site.url}/${lang}`,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.countryCode },
    ...(site.email ? { email: site.email } : {}),
    ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
  };

  // Prices are placeholders, so no offers are published yet.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { ...provider, "@id": `${site.url}/#agency` },
      ...dict.tours.items.map((tour) => ({
        "@type": "TouristTrip",
        name: tour.name,
        inLanguage: lang,
        touristType: "Private tour",
        provider: { "@id": `${site.url}/#agency` },
        itinerary: {
          "@type": "Place",
          name: tour.place,
          address: { "@type": "PostalAddress", addressLocality: tour.place, addressCountry: site.countryCode },
        },
      })),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header dict={dict} lang={lang} />
      <Story dict={dict} lang={lang} />
    </>
  );
}
