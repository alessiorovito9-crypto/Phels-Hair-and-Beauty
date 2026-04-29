import type { Metadata } from "next";
import "./globals.css";
import {
  BUSINESS,
  BOOKING_URL,
  SITE_URL,
  fullAddressString,
  mapsPlaceUrl
} from "./lib/business";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Phel's Hair & Beauty | Hair Salon in Stellenbosch | Book Now",
    template: "%s | Phel's Hair & Beauty Stellenbosch"
  },
  description:
    "Looking for a top-rated hair salon in Stellenbosch? Phel's Hair & Beauty offers expert cuts, colour, and styling at affordable prices. Book today.",
  keywords: [
    "Hair salon Stellenbosch",
    "Hairdresser Stellenbosch",
    "Hair colour Stellenbosch",
    "Affordable haircuts Stellenbosch",
    "Beauty salon Stellenbosch Central",
    "Hair stylist Stellenbosch",
    "Hair salon near CoCreate Hub Stellenbosch",
    "Kids haircuts Stellenbosch",
    "Bridal hair Stellenbosch",
    "Phel's Hair & Beauty"
  ],
  authors: [{ name: BUSINESS.name }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  alternates: { canonical: SITE_URL },
  category: "Hair Salon",
  openGraph: {
    title: "Phel's Hair & Beauty | Hair Salon in Stellenbosch | Book Now",
    description:
      "Top-rated hair salon in Stellenbosch. Expert cuts, colour & styling at affordable prices — inside CoCreate Hub. Book online today.",
    url: SITE_URL,
    siteName: BUSINESS.name,
    locale: "en_ZA",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Phel's Hair & Beauty — Hair Salon in Stellenbosch"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Phel's Hair & Beauty | Hair Salon in Stellenbosch",
    description:
      "Warm, top-rated hair salon in Stellenbosch. 5.0 ★ on Google. Book online today.",
    images: [`${SITE_URL}/og-image.jpg`]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  verification: {
    // TODO: replace with the actual verification token after submitting the
    // site to Google Search Console.
    // google: "your-google-site-verification-token"
  },
  icons: { icon: "/favicon.ico" }
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HairSalon", "BeautySalon"],
  "@id": `${SITE_URL}#hairsalon`,
  name: BUSINESS.name,
  alternateName: "Phels Hair and Beauty",
  description:
    "Warm, professional hair and beauty salon in Stellenbosch Central — affordable cuts, colour, styling, kids' cuts and beauty treatments. Located inside CoCreate Hub.",
  url: SITE_URL,
  telephone: BUSINESS.phoneIntl,
  email: BUSINESS.email,
  image: [`${SITE_URL}/og-image.jpg`],
  logo: `${SITE_URL}/logo.png`,
  priceRange: BUSINESS.priceRange,
  currenciesAccepted: "ZAR",
  paymentAccepted: BUSINESS.paymentAccepted.join(", "),
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.line1,
    addressLocality: BUSINESS.address.line2,
    addressRegion: BUSINESS.address.region,
    postalCode: BUSINESS.address.postal,
    addressCountry: BUSINESS.address.country
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.geo.lat,
    longitude: BUSINESS.geo.lng
  },
  hasMap: mapsPlaceUrl,
  areaServed: BUSINESS.areasServed.map((name) => ({
    "@type": "Place",
    name: `${name}, Stellenbosch`
  })),
  openingHoursSpecification: BUSINESS.openingHoursSpec.map((s) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: s.days,
    opens: s.opens,
    closes: s.closes
  })),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.rating.value,
    reviewCount: BUSINESS.rating.count,
    bestRating: 5,
    worstRating: 1
  },
  review: [
    {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: 5,
        bestRating: 5
      },
      author: { "@type": "Person", name: "Verified Google Reviewer" },
      reviewBody:
        "Phel is extremely kind, and clearly has years of experience. She is sensitive to what the customer wants. Her prices are also very reasonable.",
      datePublished: "2025-08-01"
    }
  ],
  sameAs: [BUSINESS.facebookUrl],
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: BOOKING_URL,
      inLanguage: "en-ZA",
      actionPlatform: [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/MobileWebPlatform"
      ]
    },
    result: { "@type": "Reservation", name: "Salon Appointment" }
  },
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Haircut" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Hair Colour" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Hair Styling" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kids' Haircut" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Beauty Treatments" } }
  ],
  knowsAbout: [
    "Hair styling",
    "Hair colour",
    "Balayage",
    "Highlights",
    "Kids' haircuts",
    "Bridal hair",
    "Beauty treatments"
  ]
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}#website`,
  url: SITE_URL,
  name: BUSINESS.name,
  inLanguage: "en-ZA",
  publisher: { "@id": `${SITE_URL}#hairsalon` },
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/?q={search_term_string}`,
    "query-input": "required name=search_term_string"
  }
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL
    }
  ]
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where is Phel's Hair & Beauty located in Stellenbosch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Phel's Hair & Beauty is located inside CoCreate Hub at 7 Victoria Street, Stellenbosch Central, Stellenbosch 7600.`
      }
    },
    {
      "@type": "Question",
      name: "How much does a haircut cost at Phel's?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Baby cuts start at R100 and Boys' Primary School cuts at R120. Ladies' and men's cuts vary by length and style — please contact us for an exact quote."
      }
    },
    {
      "@type": "Question",
      name: "Can I book online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Yes — book online any time via our Setmore booking page at ${BOOKING_URL}, or call 081 797 1348.`
      }
    },
    {
      "@type": "Question",
      name: "Do you offer kids' haircuts in Stellenbosch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Phel offers gentle kids' haircuts including baby cuts (R100) and primary-school cuts (R120) — patient with the wriggliest little clients."
      }
    }
  ]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-ZA">
      <head>
        {/* Geo meta tags — additional local SEO signals */}
        <meta name="geo.region" content="ZA-WC" />
        <meta name="geo.placename" content="Stellenbosch" />
        <meta
          name="geo.position"
          content={`${BUSINESS.geo.lat};${BUSINESS.geo.lng}`}
        />
        <meta
          name="ICBM"
          content={`${BUSINESS.geo.lat}, ${BUSINESS.geo.lng}`}
        />
        <meta name="theme-color" content="#1a1715" />
        <meta name="format-detection" content="telephone=yes" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Dancing+Script:wght@500;600&display=swap"
          rel="stylesheet"
        />

        {/* Structured data — LocalBusiness / HairSalon / Reviews / FAQ / WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
