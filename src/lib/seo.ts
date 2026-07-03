import type { Metadata } from "next";
import { site } from "@/data/site";

const baseTitle = "Ambassador Hostel";

export function pageMetadata(title: string, description: string): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: title === baseTitle || title.includes("Ambassador Hostel") ? title : `${title} | ${baseTitle}`,
    description,
    keywords: [
      "Ambassador Hostel",
      "Ambassador Hostel Lahore",
      "Hostel in Lahore",
      "Boys hostel in Lahore",
      "Student accommodation Lahore",
      "Comfortable hostel rooms Lahore",
      "Hostel with mess in Lahore",
      "Hostel with RO water Lahore",
      "Hostel room booking Lahore"
    ],
    icons: {
      icon: site.logo,
      apple: site.logo
    },
    alternates: {
      canonical: site.url
    },
    openGraph: {
      title,
      description,
      url: site.url,
      siteName: baseTitle,
      images: ["/images/ambassador-hostel/exterior-building.jpg"],
      locale: "en_PK",
      type: "website"
    }
  };
}

export function hostelJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: site.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: "Lahore",
      addressCountry: "PK"
    },
    telephone: site.phone,
    url: site.url,
    image: `${site.url}/images/ambassador-hostel/exterior-building.jpg`,
    priceRange: "Contact for room availability",
    amenityFeature: site.amenityFeatures.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true
    }))
  };
}
