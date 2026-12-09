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
    "@type": "LocalBusiness",
    name: site.name,
    url: `${site.url}/${lang}`,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.countryCode },
    ...(site.email ? { email: site.email } : {}),
    ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { ...provider, "@id": `${site.url}/#company` },
      {
        "@type": "Service",
        name: dict.meta.title,
        description: dict.meta.description,
        serviceType: "Parcel transport",
        inLanguage: lang,
        provider: { "@id": `${site.url}/#company` },
        areaServed: [
          { "@type": "Country", name: "Morocco" },
          { "@type": "Country", name: "France" },
          { "@type": "Country", name: "Spain" },
        ],
      },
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
