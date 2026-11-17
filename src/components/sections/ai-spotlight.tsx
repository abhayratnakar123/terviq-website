import Link from "next/link";
import { ArrowUpRight, FileText, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";

const capabilities = [
  {
    title: "AI product features",
    description: "Summarisation, smart search, generation and copilots embedded directly in your SaaS.",
  },
  {
    title: "Retrieval over your data (RAG)",
    description: "Answers grounded in your documents, knowledge base and databases, with sources cited.",
  },
  {
    title: "AI agents",
    description: "Tool-using agents that safely act through your APIs, CRMs and internal systems.",
  },
  {
    title: "Workflow automation",
    description: "Extraction, triage and routing that take repetitive work off your team's plate.",
  },
];

export function AiSpotlight() {
  return (
    <Section className="border-t border-border">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            index="04"
            label="AI integration & automation"
            title={
              <>
                Practical AI, <em>built for production</em>
              </>
            }
            description="We take AI beyond the demo, with evaluation, guardrails, cost control and privacy designed in from day one. Model-agnostic across OpenAI, Anthropic Claude and open-source models."
          />
          <Button asChild className="mt-10">
            <Link href="/services#ai-solutions">
              Explore AI services <ArrowUpRight />
            </Link>
          </Button>

          {/* Illustrative assistant UI */}
          <div aria-hidden="true" className="mt-14 rounded-2xl border border-border bg-card p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)]">
            <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-sm text-paper">
              What is our refund window for annual plans?
            </div>
            <div className="mt-4 flex gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-signal text-ink">
                <Sparkles className="size-3.5" />
              </span>
              <div className="text-sm leading-relaxed">
                <p>
                  Annual plans can be refunded within the window defined in your billing policy, and
                  pro-rated afterwards.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["billing-policy.pdf", "terms-v4.md"].map((src) => (
                    <span key={src} className="inline-flex items-center gap-1.5 rounded-md border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground">
                      <FileText className="size-3" /> {src}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <ol className="border-t border-foreground lg:col-span-6 lg:col-start-7 lg:mt-3">
          {capabilities.map((c, i) => (
            <li key={c.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-border py-9">
              <span className="font-serif text-3xl text-accent-text italic">{i + 1}</span>
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl">{c.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{c.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
