// Single source of truth for business details. Update once → propagates
// across UI, metadata, and JSON-LD structured data.

export const SITE_URL = "https://phelshairandbeauty.co.za";

// ⚠️  SINGLE booking destination — every "Book Now" / "Book Appointment" /
// "Schedule" CTA across the entire site must reference this constant.
// Do not add any other booking URLs anywhere.
export const BOOKING_URL = "https://cocreatehubstellenbosch.setmore.com";
export const BOOKING_ARIA_LABEL = "Book appointment at Phel's Hair & Beauty";

export const BUSINESS = {
  name: "Phel's Hair & Beauty",
  legalName: "Phel's Hair & Beauty",
  shortName: "Phel's",
  tagline: "Beautiful Hair, Personal Care, Right in the Heart of Stellenbosch",
  phone: "081 797 1348",
  phoneRaw: "0817971348",
  phoneIntl: "+27817971348",
  email: "hello@phelshairandbeauty.co.za", // placeholder
  address: {
    line1: "CoCreate Hub, 7 Victoria St",
    line2: "Stellenbosch Central",
    city: "Stellenbosch",
    region: "Western Cape",
    postal: "7600",
    country: "ZA",
    countryName: "South Africa"
  },
  // Approximate geo for the Victoria Street block in Stellenbosch Central.
  // Replace with the exact lat/lng once verified.
  geo: { lat: -33.9344, lng: 18.8597 },
  rating: { value: 5.0, count: 5 },
  priceRange: "R",
  facebookUrl: "https://www.facebook.com/", // replace with the page URL
  instagramUrl: "https://www.instagram.com/", // placeholder
  hours: {
    mondayToFriday: "9:00 – 18:00",
    saturday: "9:00 – 15:00",
    sunday: "Closed"
  },
  // schema.org openingHoursSpecification
  openingHoursSpec: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00"
    },
    { days: ["Saturday"], opens: "09:00", closes: "15:00" }
  ],
  // Areas served (for local SEO + local-pack ranking signals)
  areasServed: [
    "Stellenbosch Central",
    "Die Boord",
    "Welgevonden",
    "Mostertsdrift",
    "Dalsig",
    "Universiteitsoord",
    "Onder-Papegaaiberg",
    "Cloetesville"
  ],
  paymentAccepted: ["Cash", "Card", "EFT", "SnapScan"]
} as const;

export const fullAddressString = `${BUSINESS.address.line1}, ${BUSINESS.address.line2}, ${BUSINESS.address.city}, ${BUSINESS.address.postal}, ${BUSINESS.address.countryName}`;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  fullAddressString
)}`;

export const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  fullAddressString
)}&output=embed`;

export const mapsPlaceUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BUSINESS.name} ${fullAddressString}`
)}`;

// Local-SEO keyword bank (used for keyword-rich content + meta keywords)
export const LOCAL_KEYWORDS = [
  "Hair salon Stellenbosch",
  "Hairdresser Stellenbosch",
  "Hair colour Stellenbosch",
  "Affordable haircuts Stellenbosch",
  "Beauty salon Stellenbosch Central",
  "Hair stylist Stellenbosch",
  "Hair salon near CoCreate Hub Stellenbosch",
  "Phel's Hair & Beauty"
];
