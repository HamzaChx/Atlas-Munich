import { Metadata } from "next";
import { places } from "@/data/places";
import type { PlaceCategory } from "@/types";
import { translatedMetadata } from "@/lib/metadata";

const BASE_URL = "https://atlasmunich.de";

const SCHEMA_TYPE_BY_CATEGORY: Record<PlaceCategory, string> = {
  restaurant: "Restaurant",
  cafe: "CafeOrCoffeeShop",
  bakery: "Bakery",
  grocery: "GroceryStore",
  butcher: "Store",
  mosque: "PlaceOfWorship",
  "study-spot": "LocalBusiness",
  sport: "SportsActivityLocation",
  leisure: "EntertainmentBusiness",
  park: "Park",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return translatedMetadata(locale, "map", "/map");
}

export default function PlacesLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": places.map((place) => ({
      "@type": SCHEMA_TYPE_BY_CATEGORY[place.category],
      "@id": `${BASE_URL}/map#${place.slug}`,
      name: place.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: place.address,
        addressLocality: "Munich",
        addressCountry: "DE",
      },
      ...(place.lat && place.lng
        ? { geo: { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng } }
        : {}),
      ...(place.phone ? { telephone: place.phone } : {}),
      ...(place.website ? { url: place.website } : {}),
      ...(place.price ? { priceRange: place.price } : {}),
      ...(place.rating && place.reviewCount
        ? {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: place.rating,
              reviewCount: place.reviewCount,
            },
          }
        : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
