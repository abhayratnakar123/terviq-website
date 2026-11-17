import Link from "next/link";
import { ArrowRight, Bot, FileSearch, ShieldCheck, Sparkles, Workflow } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";

const capabilities = [
  {
    icon: Sparkles,
    title: "AI product features",
    description: "Summarisation, smart search, content generation and copilots embedded in your SaaS.",
  },
  {
    icon: FileSearch,
    title: "RAG over your data",
    description: "Answers grounded in your documents, knowledge base and databases, with sources cited.",
  },
  {
    icon: Bot,
    title: "AI agents",
    description: "Tool-using agents that work with your APIs, CRMs and internal systems.",
  },
  {
    icon: Workflow,
    title: "Workflow automation",
    description: "Document processing, triage, extraction and routing that remove repetitive manual work.",
  },
];

export function AiSpotlight() {
  return (
    <Section className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.65_0.19_262/0.14),transparent)]"
      />
      <Container className="relative">
        <div className="glow-border overflow-hidden rounded-[2rem] border border-border bg-card/50 p-8 backdrop-blur sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="AI integration & automation"
                title="Practical AI, engineered for production"
                description="We help teams move beyond demos to AI features that are reliable, measurable and cost-aware, built with evaluation, guardrails and data privacy from day one."
              />
              <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  Privacy-conscious architecture suitable for GDPR and UK GDPR contexts
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  Model-agnostic: OpenAI, Anthropic Claude and open-source models
                </li>
              </ul>
              <Button asChild className="mt-9">
                <Link href="/services#ai-solutions">
                  Explore AI services <ArrowRight />
                </Link>
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {capabilities.map(({ icon: Icon, title, description }) => (
                <div key={title} className="rounded-2xl border border-border bg-background/60 p-6">
                  <Icon className="size-5 text-accent" aria-hidden="true" />
                  <h3 className="mt-5 font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
