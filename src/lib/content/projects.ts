/**
 * Portfolio case studies.
 *
 * IMPORTANT: Only set `published: true` once you have written authorisation
 * from the product owner to feature the project. Unpublished projects are
 * excluded from the Work page, homepage, sitemap and static generation.
 *
 * Descriptions cover engineering contributions only. They do not claim
 * ownership of the products, client relationships, results or testimonials.
 */
export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  published: boolean;
  scope: string[];
  stack: string[];
  overview: string;
  challenge: string;
  contributions: { title: string; detail: string }[];
  engineeringHighlights: string[];
  /** Public URL of the live product, shown as "Visit live site". */
  liveUrl?: string;
  /** Real screenshot in /public. Without one, an illustrative visual is used. */
  image?: { src: string; alt: string };
  /** Optional label such as "Concept project" shown next to the category. */
  tag?: string;
};

export const projects: Project[] = [
  {
    slug: "ridejoy",
    name: "RideJoy",
    category: "Travel & Booking Platform",
    summary:
      "Backend and web engineering for an equestrian booking marketplace: cart checkout, Stripe Connect payouts, cancellation policies, park discovery on PostGIS and a full admin console.",
    published: true,
    liveUrl: "https://ridejoy.com/parks",
    scope: ["Backend Engineering", "Payment Integration", "Full-Stack Web", "API Integrations"],
    stack: [
      "NestJS",
      "TypeScript",
      "PostgreSQL + PostGIS",
      "Redis + BullMQ",
      "Stripe Connect",
      "Socket.IO",
      "Firebase Cloud Messaging",
      "Next.js",
      "Cloudinary",
    ],
    overview:
      "RideJoy is an equestrian travel and booking platform that helps riders discover places to stay and ride with their horses, and helps hosts list and manage properties. Our engineering work focused on the platform's backend API and supporting the web experience.",
    challenge:
      "The platform combines marketplace bookings, host payouts, geospatial discovery and real-time communication. That requires careful handling of location data, payment flows between travellers and hosts, and a large volume of scheduled data synchronisation from public sources.",
    contributions: [
      {
        title: "Modular NestJS backend",
        detail:
          "Structured the API into clear domain modules covering listings, bookings, availability, host profiles, reviews, messaging, notifications and administration, with typed DTOs and validation throughout.",
      },
      {
        title: "Marketplace payments",
        detail:
          "Implemented booking payments and host payouts using Stripe Payment Intents and Stripe Connect, including cancellation policies and payout handling.",
      },
      {
        title: "Geospatial discovery",
        detail:
          "Built location-aware search on PostgreSQL with PostGIS, powering park and venue discovery from multiple public data sources.",
      },
      {
        title: "Background processing",
        detail:
          "Designed scheduled synchronisation jobs on Redis and BullMQ to ingest and keep external park and venue data up to date.",
      },
      {
        title: "Real-time & notifications",
        detail:
          "Delivered in-app messaging over WebSockets alongside push notifications via Firebase Cloud Messaging.",
      },
      {
        title: "Trust & verification integrations",
        detail:
          "Integrated third-party services for SMS, identity and background verification, places data and media storage.",
      },
    ],
    engineeringHighlights: [
      "Domain-driven module structure",
      "PostGIS geospatial queries",
      "Queue-based scheduled sync jobs",
      "Stripe Connect marketplace flows",
      "OpenAPI-documented REST API",
      "Database migrations & seed tooling",
    ],
  },
  {
    slug: "guardianflow",
    name: "GuardianFlow",
    category: "School Management & Student Safety",
    summary:
      "Backend engineering for a school dismissal and student safety platform: verified handovers, custody rules, emergency reunification, real-time staff coordination and a validated audit trail.",
    published: true,
    scope: ["Backend Engineering", "Real-time Systems", "Security & Compliance", "Custom Software"],
    stack: [
      "NestJS",
      "TypeScript",
      "MongoDB",
      "Socket.IO",
      "Firebase Cloud Messaging",
      "Swagger / OpenAPI",
      "Jest",
      "GitHub Actions",
    ],
    overview:
      "GuardianFlow is a school management and student safety platform focused on secure, orderly student dismissal. It helps schools verify who is collecting each student and keep a complete record of every handover. Our work centred on the backend platform.",
    challenge:
      "Student safety leaves no room for ambiguity. The system must enforce custody arrangements and authorised-pickup rules, coordinate staff across zones in real time, handle exceptions like early or late pickups, and keep a reliable audit trail, all across schools in different time zones.",
    contributions: [
      {
        title: "Multi-school platform architecture",
        detail:
          "Built a school-scoped API with role-based access for super admins, school staff and families, plus session and trusted-device management.",
      },
      {
        title: "Custody & authorised-pickup engine",
        detail:
          "Implemented custody schedules and authorised-individual rules that determine who may collect each student, and when.",
      },
      {
        title: "Dismissal workflow",
        detail:
          "Developed check-in with location validation, zone management, assignment logic, pickup windows, early and late pickups, and pickup receipts.",
      },
      {
        title: "Real-time operations",
        detail:
          "Delivered live activity feeds, alerts, escalations and push notifications so staff can act on events as they happen.",
      },
      {
        title: "Audit & integrity",
        detail:
          "Built comprehensive audit logging with a defined event catalogue and searchable history for accountability.",
      },
      {
        title: "Data operations",
        detail:
          "Added bulk import of student and family data from CSV and Excel, attendance reminders and time-zone-aware scheduling.",
      },
    ],
    engineeringHighlights: [
      "Rules engine for custody schedules",
      "WebSocket real-time updates",
      "Role-based, school-scoped access",
      "Audit event catalogue",
      "Time-zone-aware scheduling",
      "Automated test coverage with Jest",
    ],
  },
  {
    slug: "legacee",
    name: "Legacee",
    category: "Fitness & Wellness Website",
    tag: "Concept project",
    summary:
      "A premium, conversion-focused website for a gym, dance studio and spa, designed to turn local searches into free-trial bookings.",
    published: true,
    liveUrl: "https://legacee-web.vercel.app/",
    image: {
      src: "/work/legacee.png",
      alt: "Legacee website homepage with the headline 'Where champions train' and a coaches panel",
    },
    scope: ["Web Design", "Front-End Development", "Local SEO"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    overview:
      "Legacee Gyms & Spa is a premium fitness, dance and wellness venue in Chandigarh. We designed and built a website that presents its champion coaches, programmes and facilities with the polish of a premium brand.",
    challenge:
      "Most gym visitors decide quickly and on mobile. The site needed to build trust in seconds, help visitors find the right programme, and make booking a trial effortless, while ranking for competitive local searches.",
    contributions: [
      {
        title: "Brand-led design system",
        detail:
          "A bold editorial visual language with expressive typography, a signature accent colour and consistent, reusable components.",
      },
      {
        title: "Program finder quiz",
        detail:
          "An interactive quiz that recommends the right programme based on a visitor's goals, guiding them towards a trial booking.",
      },
      {
        title: "Frictionless enquiries",
        detail:
          "WhatsApp-first booking with pre-filled messages, plus a floating enquiry button available on every screen.",
      },
      {
        title: "Rich media storytelling",
        detail:
          "Video reels, a facility gallery, coach profiles and transformation stories, with smooth scroll-triggered motion.",
      },
      {
        title: "Plans & visit information",
        detail:
          "Clear membership plan comparisons, opening hours and an embedded map with directions.",
      },
      {
        title: "Local SEO foundations",
        detail:
          "Location-targeted metadata, structured data, sitemap, robots rules and generated social-share images.",
      },
    ],
    engineeringHighlights: [
      "Next.js App Router",
      "Mobile-first responsive design",
      "Framer Motion animations",
      "Interactive program quiz",
      "Structured data for local search",
      "Optimised images and video",
    ],
  },
  {
    slug: "shred-house",
    name: "Shred House",
    category: "Gym Website",
    summary:
      "A high-energy website for a strength and conditioning gym, built around video, clear membership plans and one-tap trial bookings.",
    published: true,
    liveUrl: "https://shred-house-web.vercel.app/",
    image: {
      src: "/work/shred-house.png",
      alt: "Shred House website homepage with the headline 'Built in Mohali. Built different.'",
    },
    scope: ["Web Design", "Front-End Development", "Local SEO"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    overview:
      "Shred House is a strength and fitness gym in Mohali. We designed and built a bold, video-led website that captures the gym's energy and turns visitors into trial members.",
    challenge:
      "The gym's atmosphere is its biggest selling point, which is hard to convey on a static page. The site needed to feel as intense as the gym itself while staying fast on mobile networks and easy to act on.",
    contributions: [
      {
        title: "Video-led hero",
        detail:
          "A full-screen background video and oversized condensed typography that communicate the brand's intensity instantly.",
      },
      {
        title: "Conversion-focused structure",
        detail:
          "A clear path from programmes and classes to plans and a free-trial call-to-action, repeated at key points on the page.",
      },
      {
        title: "WhatsApp booking",
        detail:
          "One-tap WhatsApp enquiries with pre-filled messages and a persistent floating button.",
      },
      {
        title: "Community & proof",
        detail:
          "Trainer profiles, transformation stories, a gallery, reels and reviews linked to the gym's Google listing.",
      },
      {
        title: "Visit & directions",
        detail: "Opening hours, location details and an embedded Google Map for easy directions.",
      },
      {
        title: "Local SEO foundations",
        detail:
          "Location-targeted metadata, structured data, sitemap and social-share images to support local search visibility.",
      },
    ],
    engineeringHighlights: [
      "Next.js App Router",
      "Background video optimisation",
      "Framer Motion animations",
      "Mobile-first responsive design",
      "Structured data for local search",
      "Deployed on Vercel",
    ],
  },
];

export const publishedProjects = projects.filter((p) => p.published);

export function getProject(slug: string) {
  return publishedProjects.find((p) => p.slug === slug);
}
