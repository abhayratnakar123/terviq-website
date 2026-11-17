import type { LucideIcon } from "lucide-react";
import {
  Compass,
  Eye,
  FileCode2,
  Gauge,
  Globe2,
  Handshake,
  MessagesSquare,
  PackageCheck,
  Search,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";

type Item = { icon: LucideIcon; title: string; description: string };

export const whyChoose: Item[] = [
  {
    icon: FileCode2,
    title: "Engineering-first quality",
    description:
      "Typed, tested, documented code with clear architecture, built to be extended by your team or ours long after launch.",
  },
  {
    icon: MessagesSquare,
    title: "Clear, proactive communication",
    description:
      "Weekly progress updates, transparent planning and direct access to the engineers building your product. No surprises.",
  },
  {
    icon: Globe2,
    title: "Built for global teams",
    description:
      "Structured async collaboration with scheduled overlap for clients across North America, Europe and Asia-Pacific.",
  },
  {
    icon: ShieldCheck,
    title: "Security & privacy by default",
    description:
      "Secure authentication, least-privilege access and data handling designed with GDPR and UK GDPR requirements in mind.",
  },
  {
    icon: Gauge,
    title: "Built to scale",
    description:
      "Architecture decisions that support your next stage of growth without premature complexity.",
  },
  {
    icon: Handshake,
    title: "Long-term partnership",
    description:
      "We stay invested after launch with maintenance, iteration and technical guidance as your product evolves.",
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  icon: LucideIcon;
  description: string;
  outputs: string[];
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    icon: Search,
    description:
      "We learn your business, users and constraints, and define what success looks like before any code is written.",
    outputs: ["Discovery workshop", "Requirements & scope", "Risk assessment"],
  },
  {
    step: "02",
    title: "Plan",
    icon: Compass,
    description:
      "We design the architecture, map the delivery roadmap and agree milestones, estimates and communication cadence.",
    outputs: ["Technical architecture", "Milestone roadmap", "Transparent estimate"],
  },
  {
    step: "03",
    title: "Build",
    icon: Workflow,
    description:
      "We deliver in short, iterative cycles with working software at every milestone, plus code review, testing and regular demos.",
    outputs: ["Iterative sprints", "Weekly updates", "Staging previews"],
  },
  {
    step: "04",
    title: "Deliver",
    icon: PackageCheck,
    description:
      "We launch with confidence, hand over documentation and knowledge, and continue supporting your product as it grows.",
    outputs: ["Production launch", "Documentation & handover", "Ongoing support"],
  },
];

export const values: Item[] = [
  {
    icon: Target,
    title: "Outcomes over output",
    description:
      "We measure success by what the software achieves for your business, not by lines of code or hours logged.",
  },
  {
    icon: Eye,
    title: "Radical transparency",
    description:
      "Honest estimates, visible progress and early warnings. You always know where your project stands.",
  },
  {
    icon: FileCode2,
    title: "Craft and accountability",
    description:
      "We take ownership of the quality of our work, from the first commit to production support.",
  },
  {
    icon: Handshake,
    title: "Partnership mindset",
    description:
      "We think like part of your team, challenging assumptions and recommending what is right, not just what is asked.",
  },
];

export const engagementModels = [
  {
    title: "Project-based delivery",
    description:
      "A defined scope, milestones and timeline. Ideal for MVPs, new products and well-scoped features.",
  },
  {
    title: "Dedicated engineering",
    description:
      "Ongoing capacity embedded in your roadmap. Ideal for scaling products and continuous development.",
  },
  {
    title: "Maintenance & support",
    description:
      "A monthly retainer covering monitoring, upgrades, fixes and improvements for production systems.",
  },
];

export const faqs = [
  {
    q: "Which regions do you work with?",
    a: "We work with clients in the United States, United Kingdom, European Union, Canada, Australia, New Zealand and internationally. Our delivery process is designed for distributed collaboration, with async updates and scheduled overlap hours.",
  },
  {
    q: "How do engagements usually start?",
    a: "With a free introductory call to understand your goals, followed by a short discovery phase. You then receive a clear proposal with scope, milestones and an estimate before any commitment.",
  },
  {
    q: "Who owns the code and intellectual property?",
    a: "You do. Upon payment, all code and intellectual property we create for your project is assigned to you, and we are happy to sign an NDA before discussing details.",
  },
  {
    q: "Can you work on an existing codebase?",
    a: "Yes. We regularly take over, audit and modernise existing systems. We start with a technical review so we can give you an honest assessment and plan.",
  },
  {
    q: "How do you handle data protection?",
    a: "We follow privacy-by-design principles and can work within GDPR and UK GDPR requirements, including data processing agreements where needed.",
  },
];
