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
  accent: "blue" | "emerald";
};

export const projects: Project[] = [
  {
    slug: "ridejoy",
    name: "RideJoy",
    category: "Travel & Booking Platform",
    summary:
      "Backend and web platform engineering for an equestrian travel and booking platform connecting riders with hosts, venues and parks.",
    published: true,
    accent: "emerald",
    scope: ["Backend Engineering", "Payment Integration", "Web Development", "API Integrations"],
    stack: [
      "NestJS",
      "TypeScript",
      "PostgreSQL + PostGIS",
      "Redis",
      "BullMQ",
      "Stripe Connect",
      "Socket.IO",
      "Firebase Cloud Messaging",
      "Next.js",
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
      "Backend engineering for a school dismissal and student safety platform covering pickups, custody rules, real-time alerts and audit trails.",
    published: true,
    accent: "blue",
    scope: ["Backend Engineering", "Real-time Systems", "Custom Software"],
    stack: [
      "NestJS",
      "TypeScript",
      "MongoDB",
      "Socket.IO",
      "Firebase Cloud Messaging",
      "Swagger / OpenAPI",
      "Jest",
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
];

export const publishedProjects = projects.filter((p) => p.published);

export function getProject(slug: string) {
  return publishedProjects.find((p) => p.slug === slug);
}
