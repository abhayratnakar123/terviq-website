/**
 * Central site configuration.
 * Update these values once (domain, email, socials) and they propagate
 * to metadata, the footer, the contact page, sitemap and structured data.
 */
export const siteConfig = {
  name: "Terviq Technologies",
  shortName: "Terviq",
  tagline: "Engineering products. Delivering progress.",
  positioning: "Your Technology Partner for SaaS Product Development.",
  description:
    "Terviq Technologies is a software development agency building SaaS products, scalable backends, AI-powered features and custom software for startups and technology companies across the US, UK, Europe, Canada, Australia and New Zealand.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://terviq.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "terviqtechnologies@gmail.com",
  phone: {
    display: "+91 82848 73029",
    /** E.164 without "+", used for tel: and WhatsApp links */
    raw: "918284873029",
  },
  /** Optional scheduling link (e.g. Cal.com or Calendly). When empty, "Book a call" opens WhatsApp. */
  bookingUrl: "",
  address: {
    street: "Site No. 252, International Airport Road, Sector 67",
    locality: "Sahibzada Ajit Singh Nagar",
    region: "Punjab",
    postalCode: "160062",
    country: "India",
    countryCode: "IN",
  },
  regions: [
    "United States",
    "United Kingdom",
    "European Union",
    "Canada",
    "Australia",
    "New Zealand",
  ],
  socials: {
    linkedin: "",
    github: "",
    x: "",
  },
} as const;

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
