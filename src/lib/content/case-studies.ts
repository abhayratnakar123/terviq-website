/**
 * Long-form case study content for platform projects.
 *
 * Every statement here is drawn from the project source code, changelogs and
 * commit history. Nothing describes business results, user numbers or client
 * outcomes, because none of that can be verified from the code. "At a glance"
 * figures are counts taken from the whole codebase, not from our commits alone.
 *
 * A project with an entry here renders the detailed layout at /work/[slug].
 * Projects without one fall back to the standard case study template.
 */

export type StatusState = "live" | "built" | "partial" | "pending" | "separate";

/** A real screenshot of a public page, captured from the live product. */
export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
  /** Page the screenshot was taken from, shown in the browser frame. */
  url: string;
  width: number;
  height: number;
};

export type DiagramTier = {
  label: string;
  nodes: { name: string; note?: string }[];
};

export type FlowStep = {
  title: string;
  detail: string;
  /** Short state label shown on the step, e.g. a booking status. */
  tag?: string;
};

export type CaseStudy = {
  slug: string;
  headline: string;
  industry: string;
  productCategory: string;
  role: string;
  statusLabel: string;
  atAGlance: { value: string; label: string }[];
  overview: string[];
  industryContext: string;
  problem: { lead: string; points: string[] };
  solution: {
    lead: string;
    audiences: { name: string; points: string[] }[];
  };
  functionality: { title: string; detail: string }[];
  challenges: { title: string; problem: string; approach: string }[];
  implementation: { paragraphs: string[]; architecture: DiagramTier[]; architectureCaption: string };
  stack: { group: string; items: string[] }[];
  contribution: { lead: string; areas: { title: string; detail: string }[]; teamNote: string };
  status: { summary: string; items: { area: string; state: StatusState; note: string }[] };
  workflow: { title: string; intro: string; steps: FlowStep[]; branches: FlowStep[]; caption: string };
  /** Real screenshots of public pages only. Never admin screens or personal data. */
  screenshots?: Screenshot[];
  summary: string[];
  relatedServices: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ridejoy",
    headline:
      "A two-sided booking marketplace for people who travel with their horses, with stays, payments, host payouts and trip planning in one platform.",
    industry: "Travel, hospitality & equestrian",
    productCategory: "Two-sided booking marketplace",
    role: "Backend & web platform engineering",
    statusLabel: "Parks pages live · platform pre-1.0",
    atAGlance: [
      { value: "68", label: "Database entities" },
      { value: "93", label: "Schema migrations" },
      { value: "380+", label: "API route handlers" },
      { value: "10", label: "Scheduled data-sync jobs" },
    ],
    overview: [
      "RideJoy is a booking platform for equestrian travel. Riders find places to stay that can also house their horses, such as stalls, paddocks and arenas. They can also discover parks, trails and fairgrounds along the route they plan to drive.",
      "Hosts list properties, set capacity and pricing, choose a cancellation policy, invite co-hosts and receive payouts. An internal admin console lets the RideJoy team verify hosts, moderate listings, review refunds and manage park data.",
    ],
    industryContext:
      "Travelling with horses is a niche that general booking platforms serve badly. A stay has to suit the animals as well as the people. Travellers need to know about stabling, turnout, water and trailer parking, and they plan long drives between riding destinations.",
    problem: {
      lead: "Riders planning a trip had no single place to find horse-friendly accommodation, book it safely and plan where to ride along the way.",
      points: [
        "Horse-friendly stays are scattered across small hosts, venue websites and word of mouth, with no consistent listing information about facilities for horses.",
        "Hosts need to take payments, apply their own cancellation terms and get paid out, without running their own payment infrastructure.",
        "Trip planning needs location data the platform does not own, such as national parks, trails, campgrounds and fairgrounds.",
        "A marketplace that handles money and people's animals needs verification, moderation and an audit trail from day one.",
      ],
    },
    solution: {
      lead: "A single backend API serves the mobile app, the web platform and the admin console. Marketplace bookings, payments and geospatial discovery are built in as core parts of the product.",
      audiences: [
        {
          name: "Travellers",
          points: [
            "Search stays by location, dates, party size and number of horses",
            "Book instantly or send a request, including several listings from one host in one payment",
            "Discover parks, trails and fairgrounds near a point or along a driving route",
            "Message hosts, save favourites, leave reviews",
          ],
        },
        {
          name: "Hosts",
          points: [
            "Guided onboarding and a multi-step listing wizard covering horse facilities",
            "Availability calendars, pricing, capacity limits and cancellation policies",
            "Stripe Connect onboarding, balances and payout history",
            "Co-hosts who help manage properties",
          ],
        },
        {
          name: "Platform team",
          points: [
            "An admin console for users, hosts, listings, bookings and disputes",
            "Refund adjudication and approval of custom cancellation policies",
            "ID, insurance and report verification queues",
            "Park and fairground data management, audit log and Excel exports",
          ],
        },
      ],
    },
    functionality: [
      {
        title: "Instant & request-to-book",
        detail:
          "Listings can be booked instantly or by request. If a request goes unanswered within the host's response window, it expires automatically. If a party is larger than the host's limits for units, guests or horses, an instant booking becomes a request and the reason is recorded.",
      },
      {
        title: "Multi-listing cart checkout",
        detail:
          "A traveller can book several listings from the same host with one payment. Each listing becomes its own booking, linked into a group that is confirmed or released as a whole.",
      },
      {
        title: "Marketplace payments & payouts",
        detail:
          "Card payments use Stripe PaymentIntents. Hosts onboard to Stripe Connect Express accounts. Earnings build up as a balance the host can withdraw by transfer once their Stripe payouts are enabled.",
      },
      {
        title: "Cancellation policy engine",
        detail:
          "Hosts choose a flexible, moderate or strict policy, or propose a custom ladder of refund tiers for an admin to approve. Each booking keeps a snapshot of the policy that applied when it was made.",
      },
      {
        title: "Parks, trails & fairgrounds",
        detail:
          "Park, campground, trail, visitor-centre and alert data from the US National Park Service and OpenStreetMap, kept current by scheduled jobs and searchable by distance or along a route.",
      },
      {
        title: "Messaging & notifications",
        detail:
          "Real-time host–traveller chat over WebSockets with attachments and blocking. Firebase push notifications, SMS alerts for new messages and transactional email.",
      },
      {
        title: "Trust & verification",
        detail:
          "Email and phone verification, identity verification records, insurance requests, user reports and a Checkr background-check integration, all reviewed in admin queues.",
      },
      {
        title: "Admin operations console",
        detail:
          "Around forty admin screens for users, hosts, listings, bookings, refunds, reviews, badges, referrals, parks and support tickets, with bulk edit, Excel export and an audit log.",
      },
    ],
    challenges: [
      {
        title: "Booking several listings in one payment without double-booking",
        problem:
          "A cart can hold several properties. Two travellers checking out at the same moment must never both get the same dates. A failed or abandoned payment must release every listing in the cart, not just some of them.",
        approach:
          "Checkout runs inside one database transaction and locks the properties in a fixed order to avoid deadlocks. Each booking is created by the same reservation routine used for single bookings. The group shares one PaymentIntent and a time-limited hold. Confirmation is all-or-nothing, a scheduled job releases abandoned holds, and a payment that arrives after its hold has expired is refunded automatically.",
      },
      {
        title: "Payments that do not settle immediately",
        problem:
          "Buy-now-pay-later methods can report a payment as processing for minutes after the traveller finishes checkout. Treating that as abandoned would cancel a valid booking, and treating it as paid would confirm money that may never arrive.",
        approach:
          "The booking model has an explicit processing state with its own hold window. Stripe webhooks move bookings between states, so a processing booking is never released as abandoned or confirmed as paid until Stripe has finalised it.",
      },
      {
        title: "Refunds the platform can defend",
        problem:
          "Refund amounts depend on the policy, the timing and who cancelled. When an admin reviews a dispute, the amount the system suggests must match what it would actually have refunded.",
        approach:
          "The cancellation engine is made of pure functions with an injectable clock. Traveller cancellations and admin adjudications both run through the same code. Each booking freezes the policy that applied when it was made, and only a traveller-initiated cancellation can withhold money.",
      },
      {
        title: "Route search on a rate-limited routing service",
        problem:
          "Searching along a route queries parks, fairgrounds and listings in parallel for the same trip. The public OSRM routing server allows about one request per second.",
        approach:
          "Routes are cached by their coordinates, and the cache stores the in-flight request itself. Concurrent searches for the same trip therefore share a single OSRM call instead of racing. Results are matched against PostGIS geography columns.",
      },
      {
        title: "Keeping third-party park data fresh",
        problem:
          "Park information, alerts, campgrounds and trails change constantly and come from external APIs with their own formats and limits.",
        approach:
          "Each data type has its own BullMQ processor on Redis, run on a schedule, with typed clients for the NPS Data API, Overpass and park boundary data. The processors write into dedicated PostGIS-backed tables and are covered by unit tests.",
      },
    ],
    implementation: {
      paragraphs: [
        "The backend is a NestJS application written in TypeScript. It is organised into domain modules for listings, properties, bookings, availability, payouts, co-hosts, messaging, parks, reviews and administration. Requests are validated through typed DTOs, documented with OpenAPI, protected by JWT access and refresh tokens with role guards, and rate-limited.",
        "Data lives in PostgreSQL with the PostGIS extension and is managed through TypeORM migrations. Redis backs the BullMQ job queues. Scheduled jobs handle data sync, expiry of unpaid holds and unanswered requests, and completion of finished stays. The backend is configured for deployment on Railway.",
        "The web codebase is a Next.js App Router application. It holds the public parks, route-planner and fairground pages, the host onboarding wizard and the full admin console. It uses MapLibre for maps, TanStack Table for admin data and Sanity as the content CMS.",
      ],
      architecture: [
        {
          label: "Clients",
          nodes: [
            { name: "Mobile app", note: "separate codebase" },
            { name: "Web platform", note: "Next.js" },
            { name: "Admin console", note: "Next.js" },
          ],
        },
        {
          label: "API",
          nodes: [
            { name: "NestJS REST API", note: "JWT · role guards · OpenAPI" },
            { name: "Socket.IO gateway", note: "real-time messaging" },
            { name: "Stripe webhooks", note: "payment & Connect events" },
          ],
        },
        {
          label: "Data & jobs",
          nodes: [
            { name: "PostgreSQL + PostGIS", note: "TypeORM · migrations" },
            { name: "Redis + BullMQ", note: "scheduled sync jobs" },
            { name: "Cron jobs", note: "holds · expiry · completion" },
          ],
        },
        {
          label: "Integrations",
          nodes: [
            { name: "Stripe Connect" },
            { name: "Firebase FCM" },
            { name: "Twilio" },
            { name: "Checkr" },
            { name: "Cloudinary / S3" },
            { name: "NPS API · OSM · OSRM" },
          ],
        },
      ],
      architectureCaption:
        "System architecture, drawn from the RideJoy backend and web codebases. The mobile app is a separate codebase and is shown for context only.",
    },
    stack: [
      { group: "Backend", items: ["NestJS", "TypeScript", "TypeORM", "class-validator", "Swagger / OpenAPI", "Pino logging"] },
      { group: "Data", items: ["PostgreSQL", "PostGIS", "Redis", "BullMQ"] },
      { group: "Web", items: ["Next.js", "React", "Tailwind CSS", "MapLibre GL", "TanStack Table", "Sanity CMS"] },
      { group: "Payments", items: ["Stripe PaymentIntents", "Stripe Connect Express", "Stripe webhooks"] },
      { group: "Messaging", items: ["Socket.IO", "Firebase Cloud Messaging", "Twilio SMS", "Nodemailer"] },
      { group: "Data & media", items: ["NPS Data API", "OpenStreetMap Overpass", "OSRM", "Cloudinary", "AWS S3"] },
      { group: "Delivery", items: ["Railway", "Docker Compose (local)", "Jest", "Vitest", "Semantic versioning"] },
    ],
    contribution: {
      lead: "RideJoy was built by a small engineering team, and Terviq's engineer was one of its two core developers. We worked across the backend API and the web codebase.",
      areas: [
        {
          title: "Bookings & payments",
          detail:
            "Booking lifecycle work: over-capacity handling, refunds and payouts, cancellation policies, and blocking admin publishing until a host's Stripe payouts are enabled.",
        },
        {
          title: "Host & listing platform",
          detail:
            "Properties, host profiles, business hosts, co-hosts, day experiences and the onboarding forms behind the listing wizard.",
        },
        {
          title: "Parks & fairgrounds",
          detail:
            "Park and fairground APIs, route-discovery filters and location search that accepts city and state in any spelling.",
        },
        {
          title: "Admin console",
          detail:
            "Admin screens for hosts, listings, cancellation policies, parks and fairgrounds, plus bulk edit, Excel export and user data deletion.",
        },
        {
          title: "Web & app integration",
          detail:
            "Host onboarding on the web, CMS integration, notifications and mobile deep-linking.",
        },
        {
          title: "Release process",
          detail: "Introduced the changelog and the versioned release process used by both the backend and the web codebase.",
        },
      ],
      teamNote:
        "RideJoy is owned by its founders, and the product was built with other engineers. The mobile app and the product design are outside the scope of this case study.",
    },
    status: {
      summary:
        "The public parks, route-planner and fairground pages are live on ridejoy.com. The platform as a whole is pre-1.0: the backend is at v0.2.0 and the web codebase at v0.3.0, both in active development.",
      items: [
        { area: "Public parks, route planner & fairgrounds", state: "live", note: "Live on ridejoy.com." },
        { area: "Booking, payments & payouts", state: "built", note: "Implemented end to end, including webhooks, refunds and scheduled expiry jobs." },
        { area: "Admin console", state: "built", note: "Implemented and still being extended." },
        { area: "Background checks (Checkr)", state: "pending", note: "Integration exists but runs in test mode and is hidden from the admin console." },
        { area: "Insurance", state: "partial", note: "Hosts can request insurance; requests are emailed to the RideJoy team." },
        { area: "Mobile app", state: "separate", note: "Built in a separate codebase that this case study does not cover." },
      ],
    },
    workflow: {
      title: "How a booking moves through the system",
      intro:
        "The booking lifecycle as implemented in the backend, from search to host payout. Labels show the booking status at each stage.",
      steps: [
        { title: "Discover", detail: "Search stays by location, dates, guests and horses, or along a planned driving route.", tag: "search" },
        { title: "Checkout", detail: "Listings are locked and held while the traveller pays one Stripe PaymentIntent.", tag: "pending" },
        { title: "Payment settles", detail: "Webhooks confirm the charge. Pay-later methods wait in a processing state.", tag: "processing" },
        { title: "Host decision", detail: "Instant bookings confirm right away. Requests wait for the host until the response window closes.", tag: "awaiting_host" },
        { title: "Stay", detail: "A scheduled job marks bookings completed once the stay has ended.", tag: "completed" },
        { title: "Payout", detail: "The host's earnings are transferred to their Stripe Connect account.", tag: "payout" },
      ],
      branches: [
        { title: "Cancellation", detail: "The policy engine calculates the refund. Custom policies go to an admin to decide." },
        { title: "Abandoned or late payment", detail: "Holds are released, and a payment that arrives after its hold expired is refunded." },
      ],
      caption: "Diagram drawn from the booking, checkout and payout services in the RideJoy backend.",
    },
    screenshots: [
      {
        src: "/work/ridejoy-route-planner.jpg",
        alt: "RideJoy route planner showing a 521-mile drive from Denver to Salt Lake City on a map, with 27 numbered parks within reach of the route",
        caption: "Route planner: parks and stays within a chosen detour of a driving route, shown on a MapLibre map.",
        url: "ridejoy.com/parks/route",
        width: 1518,
        height: 647,
      },
      {
        src: "/work/ridejoy-parks.jpg",
        alt: "RideJoy parks directory with search, list and map toggles, filters for horse camping and horse trails, and photo cards for horse camps",
        caption: "Parks directory: search and filter horse-friendly parks, as a list or on a map.",
        url: "ridejoy.com/parks",
        width: 1518,
        height: 647,
      },
      {
        src: "/work/ridejoy-park-detail.jpg",
        alt: "RideJoy park page for Quinn Meadow Horse Camp with a description and a riding guide covering highlights, trailer parking and horse regulations",
        caption: "Park page: a riding guide covering trails, trailer parking and horse regulations.",
        url: "ridejoy.com/parks/quinn-meadow-horse-camp",
        width: 1518,
        height: 647,
      },
    ],
    summary: [
      "RideJoy combines the hardest parts of a marketplace, which are money moving between two sides, inventory that must never be double-booked, and trust between strangers, with location features built on public data.",
      "Our work focused on keeping those flows correct under real conditions: concurrent checkouts, payments that settle late, refund disputes and unreliable external data. We also built the admin tooling the platform team needs to run it.",
    ],
    relatedServices: ["payment-integration", "backend-engineering", "api-integrations", "full-stack-development"],
  },
  {
    slug: "guardianflow",
    headline:
      "A student dismissal and safety platform that checks who is collecting every child, coordinates staff in real time and keeps a complete record of each handover.",
    industry: "Education (K-12 schools)",
    productCategory: "School safety & operations SaaS",
    role: "Backend platform engineering",
    statusLabel: "Backend built · in active development",
    atAGlance: [
      { value: "330+", label: "API route handlers" },
      { value: "55", label: "Data collections" },
      { value: "87", label: "Automated test suites" },
      { value: "27", label: "Real-time event types" },
    ],
    overview: [
      "GuardianFlow helps schools run end-of-day dismissal safely. Parents tell the school they have arrived, and teachers release children to verified adults. School administrators see every pickup as it happens, with a full record of who collected each child and when.",
      "One backend serves three clients: a parent app, a teacher app and a school administration dashboard. A super-admin layer runs the platform across schools.",
    ],
    industryContext:
      "Dismissal is one of the highest-risk parts of the school day. Hundreds of children leave in a short window by car line, on foot or by bus. Custody arrangements, restraining orders and late or early pickups all have to be respected every time, and schools must be able to show afterwards what happened.",
    problem: {
      lead: "Many schools still manage dismissal with paper lists, radios and staff memory. That approach struggles with volume, with exceptions and with providing proof afterwards.",
      points: [
        "Staff must know instantly whether the person at the gate is allowed to collect a particular child today, which can depend on a court-ordered custody schedule.",
        "Arrivals, releases and exceptions happen across several zones at once, and every staff member needs the same live picture.",
        "Exceptions are routine: late parents, early pickups, walk-ups not on the list, children who need to be held back.",
        "In an emergency, the school needs a controlled way to reunite children with families.",
        "Every decision needs a trustworthy audit trail for the school, families and, if needed, investigators.",
      ],
    },
    solution: {
      lead: "A multi-school platform that turns dismissal into a verified, real-time workflow. Custody and pickup rules are enforced at every step, and every action is recorded.",
      audiences: [
        {
          name: "Parents",
          points: [
            "Check in on arrival, with a location check against the school",
            "Confirm each handover and receive a pickup receipt",
            "Request early or scheduled pickups and manage family members",
            "Get push notifications and see whether each one was delivered",
          ],
        },
        {
          name: "Teachers",
          points: [
            "Receive pickups routed to their zone while they are online",
            "Release children in a guarded three-step handover",
            "Hold a child or escalate an exception without stopping the queue",
            "Take attendance and handle walk-up pickups",
          ],
        },
        {
          name: "School & platform admins",
          points: [
            "Set up schools, zones, grades, pickup windows and staff rotas",
            "Upload and review custody orders and pickup restrictions",
            "Resolve escalations, approve early and walk-up pickups",
            "Run Reunification Mode, search the audit log and export records",
          ],
        },
      ],
    },
    functionality: [
      {
        title: "Verified three-step handover",
        detail:
          "The teacher releases the child, the parent confirms receipt, and the teacher confirms completion. Each step is checked and broadcast in real time. A multi-child trip moves through every step as one batch.",
      },
      {
        title: "Custody & pickup authorisation",
        detail:
          "Sole, alternating and third-party custody orders, with rotation worked out from an anchor date, plus pickup bars. One shared authorisation check covers every way a child can be collected.",
      },
      {
        title: "Check-in, queueing & assignment",
        detail:
          "A parent's check-in is validated against distance from the school and the day's attendance register. It joins the queue for their zone and is offered only to teachers who are online.",
      },
      {
        title: "Exceptions without gridlock",
        detail:
          "Teachers can hold a child or escalate an exception, and an admin can resolve it four ways. Early, scheduled and walk-up pickups have their own approval queues, and a late-arrival countdown passes the pickup to the admin.",
      },
      {
        title: "Reunification Mode",
        detail:
          "An emergency mode switches the school to a staff-driven reunification flow and notifies every family by push and email. Safety bars are still enforced throughout.",
      },
      {
        title: "Audit & compliance",
        detail:
          "Every action that changes data is recorded against a versioned event catalogue. The log is searchable and can be exported in the background as encrypted files. Rejected requests are logged too, and security alerts can be acknowledged.",
      },
      {
        title: "Identity & device security",
        detail:
          "Four roles with data separated per school. Sign-in uses one-time codes, with trusted devices that skip the code, app PIN and biometric unlock, account lockout and one active session per account.",
      },
      {
        title: "Data operations",
        detail:
          "A whole school can be imported from one Excel workbook that is validated before anything is saved. Re-uploading updates existing records. Also included: attendance reminders, student timelines and admin dashboards.",
      },
    ],
    challenges: [
      {
        title: "Getting custody rules right, every time",
        problem:
          "Who may collect a child can depend on a court order, an alternating rota, the date, or a person barred by name who arrives without an account.",
        approach:
          "The custody resolver is pure date maths with no dependence on cron jobs, so a pickup scheduled weeks ahead is checked against whoever will actually have custody that day. Unverified orders are shown to staff but restrict no one. Bars are enforced regardless of any order, and free-text name matching lets a walk-up collector be denied.",
      },
      {
        title: "Concurrent handovers & changing permissions",
        problem:
          "Several staff act on the same children at once. A parent's permission can be revoked while their pickup is already under way.",
        approach:
          "Permission is checked again at handover, and the release steps run atomically. Pickups already in progress are put on hold when permission changes, and a guard prevents two concurrent pickups for the same child. A family release checks every sibling before any child is released.",
      },
      {
        title: "An emergency mode that cannot fail silently",
        problem:
          "Reunification Mode relaxes normal checks, so turning it on by accident, or without a record, would be dangerous.",
        approach:
          "A partial unique index allows at most one active activation per school. Turning the mode on or off requires the admin to re-enter their password. Activation fails closed: if the audit record cannot be written, the mode does not turn on.",
      },
      {
        title: "An audit trail people can rely on",
        problem:
          "One bug in one feature should not be able to corrupt the record that everyone else depends on, and exporting the log should itself be accountable.",
        approach:
          "Every audit event is validated before it is saved. Malformed events are set aside and flagged rather than written. A test fails the build if the code and the published event catalogue drift apart. Background exports are encrypted with AES-256-GCM and are themselves audited.",
      },
      {
        title: "Correctness across schools and time zones",
        problem:
          "Each school is a separate tenant, and \"today\" means something different for a school in each time zone.",
        approach:
          "Every query is scoped to a school. Dedicated CI checks fail the build if a school-scoped handler skips the tenancy check or if code uses the server clock to decide what \"today\" is.",
      },
    ],
    implementation: {
      paragraphs: [
        "The backend is a NestJS application written in TypeScript, with MongoDB accessed through Mongoose. It is organised into more than thirty domain modules covering schools, students, families, custody, check-ins, assignments, pickups, attendance, reunification, audit and notifications. Every school-scoped route lives under /api/v1/schools/:schoolId, and every payload is validated and whitelisted.",
        "A Socket.IO gateway authenticates each connection and delivers 27 lifecycle events to per-school, per-zone, per-grade and per-user rooms. Each real-time event also produces a notification from a template, stored in an in-app feed and sent through Firebase Cloud Messaging. Users can set their own notification preferences, but safety-critical types cannot be switched off.",
        "A global interceptor records every request that changes data. Pickup history is also written to an append-only event ledger, which supports per-student timelines and receipts. GitHub Actions runs build, test and lint on every change, plus a separate set of tests that check the safety rules above.",
      ],
      architecture: [
        {
          label: "Clients",
          nodes: [
            { name: "Parent app", note: "iOS & Android" },
            { name: "Teacher app", note: "iOS & Android" },
            { name: "School admin dashboard", note: "web" },
          ],
        },
        {
          label: "API",
          nodes: [
            { name: "NestJS REST API", note: "JWT · roles · tenancy guard" },
            { name: "Socket.IO gateway", note: "school · zone · grade rooms" },
            { name: "Audit interceptor", note: "every mutating request" },
          ],
        },
        {
          label: "Domain engines",
          nodes: [
            { name: "Authorisation gate", note: "custody · bars · lists" },
            { name: "Assignment engine", note: "online-teacher routing" },
            { name: "Late-arrival & reminders", note: "scheduled jobs" },
          ],
        },
        {
          label: "Data & services",
          nodes: [
            { name: "MongoDB", note: "Mongoose · 55 collections" },
            { name: "Firebase FCM" },
            { name: "Email (Nodemailer)" },
            { name: "Cloudinary" },
            { name: "ExcelJS import / export" },
          ],
        },
      ],
      architectureCaption:
        "System architecture, drawn from the GuardianFlow backend codebase. The parent, teacher and admin clients are separate codebases and are shown for context only.",
    },
    stack: [
      { group: "Backend", items: ["NestJS", "TypeScript", "Mongoose", "class-validator", "Swagger / OpenAPI"] },
      { group: "Data", items: ["MongoDB", "Append-only event ledger", "Partial unique indexes"] },
      { group: "Real-time", items: ["Socket.IO", "Firebase Cloud Messaging", "In-app notification feed"] },
      { group: "Security", items: ["JWT access & refresh", "Email one-time codes", "Trusted devices", "PIN & biometric unlock", "AES-256-GCM"] },
      { group: "Data operations", items: ["ExcelJS", "CSV import & export", "Cloudinary", "Nodemailer"] },
      { group: "Quality", items: ["Jest", "GitHub Actions CI", "Safety-rule tests"] },
    ],
    contribution: {
      lead: "The GuardianFlow backend was built by a two-engineer team, with Terviq's engineer as one of the two core developers. We contributed across most of the backend's domain modules.",
      areas: [
        {
          title: "Authentication & sessions",
          detail: "Sign-in, one-time codes, trusted devices, sessions, and real-time presence that is cleared on logout.",
        },
        {
          title: "Custody & pickup safety",
          detail:
            "Custody order APIs and checks across multiple orders, re-checking pickup permission at handover, atomic release steps, and holding pickups when permission changes.",
        },
        {
          title: "Reunification Mode",
          detail:
            "The parent \"I have my child\" confirmation, releases to collectors not on the authorised list, admin tracking and the email broadcast to families.",
        },
        {
          title: "Audit & compliance",
          detail:
            "Rejecting and flagging malformed events, the event catalogue, background CSV export, saved searches, security alert acknowledgement and the live activity feed.",
        },
        {
          title: "Pickup operations",
          detail: "Assignments, pickup windows and per-school notification schedules, late pickups and walk-up notifications.",
        },
        {
          title: "Data & schools",
          detail: "CSV and Excel import, schools, families and staff modules, and the automated test suites for this work.",
        },
      ],
      teamNote:
        "GuardianFlow is owned by its founders and was built with another engineer. The parent app, teacher app, admin dashboard and the product design are separate pieces of work that this case study does not cover.",
    },
    status: {
      summary:
        "The backend is built and serves all three clients, and development is ongoing. A few newer capabilities are complete in the API but waiting on dashboard screens.",
      items: [
        { area: "Check-in, assignment & handover", state: "built", note: "Implemented with real-time events, holds, escalations and receipts." },
        { area: "Reunification Mode", state: "built", note: "Activation, family release, notifications and admin tracking implemented." },
        { area: "Audit log & exports", state: "built", note: "Implemented. Some admin screens, such as saved searches, are pending on the dashboard." },
        { area: "Custody resolver v2", state: "partial", note: "Built and tested. Not yet connected to the live pickup checks, which still use the original custody engine." },
        { area: "Parent, teacher & admin clients", state: "separate", note: "Separate codebases that this case study does not cover." },
      ],
    },
    workflow: {
      title: "How a pickup moves through the system",
      intro:
        "The dismissal flow as implemented in the backend, from a parent's arrival to a completed and recorded handover.",
      steps: [
        { title: "Check-in", detail: "The parent signals arrival, and their distance from the school and the attendance register are checked.", tag: "pending_assignment" },
        { title: "Authorise", detail: "The shared gate checks custody orders, bars and the authorised-collector list.", tag: "gate" },
        { title: "Assign", detail: "The child is queued for their zone and routed to a teacher who is online.", tag: "assigned" },
        { title: "Release", detail: "The teacher releases the child or children in the trip.", tag: "released" },
        { title: "Confirm", detail: "The parent confirms receipt, then the teacher confirms completion.", tag: "completed" },
        { title: "Record", detail: "A receipt, a timeline entry and the audit events are written.", tag: "audited" },
      ],
      branches: [
        { title: "Hold & escalate", detail: "A teacher holds the child or raises an escalation, and an admin resolves it without blocking the queue." },
        { title: "Late arrival", detail: "A countdown runs for the pickup window, then the pickup is handed to the school admin." },
      ],
      caption: "Diagram drawn from the check-in, assignment, pickup and audit modules in the GuardianFlow backend.",
    },
    summary: [
      "GuardianFlow is a platform where correctness is a matter of child safety. Custody rules, concurrent staff actions, emergency procedures and record-keeping all have to work every time.",
      "Our contribution was the engineering behind that: safety rules enforced at the boundary, workflows that stay atomic when several people act at once, an emergency mode that fails closed and an audit trail with checks against corruption. The quality of this work is backed by automated tests and CI checks rather than by convention.",
    ],
    relatedServices: ["saas-product-development", "custom-software-development", "backend-engineering"],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
