import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  BrainCircuit,
  Code2,
  CreditCard,
  Layers,
  LifeBuoy,
  Plug,
  Server,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  description: string;
  problems: string[];
  deliverables: string[];
  technologies: string[];
};

export const services: Service[] = [
  {
    slug: "saas-product-development",
    title: "SaaS Product Development",
    icon: Layers,
    summary:
      "From first release to a scalable platform: multi-tenant architecture, subscriptions and the operational foundations SaaS products depend on.",
    description:
      "We build SaaS products end to end, covering product architecture, multi-tenancy, authentication, billing, admin tooling and the infrastructure that keeps it running. Whether you are validating an MVP or scaling an existing platform, we focus on decisions that hold up as your customer base grows.",
    problems: [
      "You need to launch an MVP without accumulating architecture you will have to throw away",
      "Your product has outgrown its first codebase and is slowing your roadmap",
      "Tenancy, roles and permissions have become hard to reason about",
      "You need a dependable engineering partner rather than a rotating set of contractors",
    ],
    deliverables: [
      "Product and technical architecture",
      "Multi-tenant data model and role-based access",
      "Subscription billing and customer self-service",
      "Admin dashboards and internal tooling",
      "CI/CD, environments and production monitoring",
    ],
    technologies: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Stripe", "Redis"],
  },
  {
    slug: "ai-solutions",
    title: "AI Integration & Automation",
    icon: BrainCircuit,
    summary:
      "Production-grade AI features: LLM-powered workflows, AI assistants, retrieval over your own data, and automation that removes manual work.",
    description:
      "We help businesses move AI from demo to production. We design and build LLM-powered product features, retrieval-augmented generation (RAG) over company knowledge, AI agents that work with your existing tools, and automation pipelines for document-heavy processes, with evaluation, guardrails, cost control and data privacy built in from the start.",
    problems: [
      "You want AI features in your product but are unsure where they create real value",
      "Your team spends hours on repetitive work like triage, data entry and document review",
      "An AI prototype works in demos but is unreliable, slow or expensive in production",
      "You need AI that respects data residency and privacy requirements such as GDPR",
    ],
    deliverables: [
      "AI opportunity assessment and solution design",
      "LLM features: summarisation, extraction, classification, generation",
      "RAG systems and semantic search over your documents and data",
      "AI agents and tool-calling workflows integrated with your systems",
      "Evaluation suites, guardrails, observability and cost monitoring",
    ],
    technologies: [
      "OpenAI",
      "Anthropic Claude",
      "Vercel AI SDK",
      "LangChain",
      "pgvector",
      "Python",
    ],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    icon: Code2,
    summary:
      "Software shaped around how your business actually operates: internal platforms, workflow systems and customer-facing applications.",
    description:
      "Off-the-shelf tools rarely fit complex operations. We design and build custom software that matches your processes, from operational platforms and booking systems to scheduling engines and data-heavy back-office tools, engineered for clarity and long-term maintainability.",
    problems: [
      "Your team relies on spreadsheets and disconnected tools to run core operations",
      "Existing software forces your process to bend around its limitations",
      "Business rules are complex, such as schedules, permissions, compliance or audit trails",
    ],
    deliverables: [
      "Requirements discovery and domain modelling",
      "Web applications and operational dashboards",
      "Workflow, scheduling and rules engines",
      "Data import/export, reporting and audit logging",
    ],
    technologies: ["TypeScript", "React", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    slug: "backend-engineering",
    title: "Backend Engineering",
    icon: Server,
    summary:
      "Robust, well-structured backends with Node.js, NestJS, TypeScript, PostgreSQL and Prisma, designed for correctness, performance and scale.",
    description:
      "The backend is where reliability is won or lost. We build and modernise APIs, data models, background processing and real-time systems with strong typing, clear module boundaries, automated tests and observability, so your platform behaves predictably under real-world load.",
    problems: [
      "Your API is slow, fragile or difficult for new engineers to change safely",
      "Background jobs, queues and scheduled tasks fail silently",
      "Your data model no longer reflects the business and migrations feel risky",
      "You need real-time features such as live updates, notifications and tracking",
    ],
    deliverables: [
      "API design (REST, WebSockets) with OpenAPI documentation",
      "Database design, migrations and query optimisation",
      "Queues, scheduled jobs and event-driven processing",
      "Authentication, authorisation and security hardening",
      "Backend modernisation and refactoring of legacy systems",
    ],
    technologies: [
      "Node.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
    ],
  },
  {
    slug: "full-stack-development",
    title: "Full-Stack Development",
    icon: Blocks,
    summary:
      "Fast, accessible, SEO-friendly web applications with React and Next.js, built on the same engineering standards as our backends.",
    description:
      "We build complete web applications, covering interface, API and data layer, so your product ships as one coherent system. Our front-end work prioritises performance, accessibility and maintainable component architecture.",
    problems: [
      "Your web app feels slow or inconsistent across devices",
      "Front-end and back-end teams are out of sync, so features stall at the boundary",
      "Your marketing site and product need better SEO and Core Web Vitals",
    ],
    deliverables: [
      "Next.js applications using the App Router and server components",
      "Design-system-driven, reusable UI components",
      "Responsive, accessible interfaces (WCAG-minded)",
      "Performance optimisation and technical SEO",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    slug: "payment-integration",
    title: "Payment Integration",
    icon: CreditCard,
    summary:
      "Stripe payments, subscriptions, marketplaces and webhooks, implemented carefully because money flows must be correct.",
    description:
      "We implement payment systems that finance teams and customers can trust: one-off payments, recurring subscriptions, usage-based billing, marketplace payouts with Stripe Connect, and idempotent webhook handling that keeps your records consistent with Stripe.",
    problems: [
      "Subscription states drift out of sync between your app and Stripe",
      "You are launching a marketplace and need split payments and payouts",
      "Failed payments, refunds and disputes are handled manually",
      "You need to support multiple currencies and regional payment methods",
    ],
    deliverables: [
      "Stripe Checkout, Payment Intents and Billing",
      "Subscription lifecycle: trials, upgrades, proration, dunning",
      "Stripe Connect marketplace onboarding and payouts",
      "Reliable, idempotent webhook processing",
      "Multi-currency pricing and tax-ready setups",
    ],
    technologies: ["Stripe", "Stripe Connect", "Webhooks", "NestJS", "PostgreSQL"],
  },
  {
    slug: "api-integrations",
    title: "API Development & Integrations",
    icon: Plug,
    summary:
      "Clean, documented APIs and dependable connections to the third-party services your product relies on.",
    description:
      "Modern products run on integrations. We design public and internal APIs, and connect your platform to services for messaging, identity verification, maps and location, storage, CRMs and more, with retries, rate limiting and monitoring so integrations keep working when providers misbehave.",
    problems: [
      "Partners and customers need a well-documented API to build on",
      "Third-party integrations break without anyone noticing",
      "Data is duplicated and inconsistent across systems",
    ],
    deliverables: [
      "REST API design, versioning and OpenAPI/Swagger docs",
      "Third-party integrations (messaging, maps, storage, verification, CRM)",
      "Push notifications, email and SMS delivery pipelines",
      "Webhooks, sync jobs and data pipelines",
    ],
    technologies: ["REST", "OpenAPI", "Twilio", "Firebase", "AWS S3", "Google Maps"],
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & Technical Support",
    icon: LifeBuoy,
    summary:
      "Ongoing care for production software: monitoring, fixes, upgrades and steady improvement after launch.",
    description:
      "Launch is the beginning. We provide ongoing maintenance and technical support for existing products, covering dependency and framework upgrades, performance tuning, security patches, bug fixing and continuous improvement, with clear reporting so you always know the state of your system.",
    problems: [
      "Your original developers have moved on and the codebase is unfamiliar",
      "Dependencies are out of date and security updates keep slipping",
      "Production issues take too long to diagnose and fix",
    ],
    deliverables: [
      "Codebase audit and technical health report",
      "Monitoring, alerting and incident response",
      "Framework and dependency upgrades",
      "Monthly maintenance retainers with clear reporting",
    ],
    technologies: ["Sentry", "GitHub Actions", "Docker", "Vercel", "AWS"],
  },
];

export const techStack = [
  "TypeScript",
  "Node.js",
  "NestJS",
  "React",
  "Next.js",
  "PostgreSQL",
  "Prisma",
  "MongoDB",
  "Redis",
  "Stripe",
  "OpenAI",
  "Anthropic Claude",
  "Docker",
  "AWS",
  "Vercel",
  "Tailwind CSS",
];
