import { safeFetch } from "@/sanity/fetch";
import { siteSettingsQuery } from "@/sanity/queries";

export async function RestaurantJsonLd() {
  const settings = await safeFetch(siteSettingsQuery, null);

  const s = settings as {
    restaurantName?: string;
    address?: string;
    phone?: string;
    tagline?: string;
  } | null;

  if (!s?.restaurantName) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: s.restaurantName,
    description: s.tagline,
    address: s.address
      ? { "@type": "PostalAddress", streetAddress: s.address }
      : undefined,
    telephone: s.phone,
    url: process.env.NEXT_PUBLIC_BASE_URL || "https://rannaghor.com",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
