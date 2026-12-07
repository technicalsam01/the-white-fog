import { business, launch } from "@/config/business";

/** LocalBusiness structured data — emitted ONLY once the address is verified. */
export function JsonLd() {
  if (!business.address) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: business.name,
    url: launch.siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: business.city,
      addressRegion: business.region,
      addressCountry: "IN",
    },
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(business.instagramUrl ? { sameAs: [business.instagramUrl] } : {}),
    ...(business.mapsUrl ? { hasMap: business.mapsUrl } : {}),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
