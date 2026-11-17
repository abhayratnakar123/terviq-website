import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, CircleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout/container";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { engagementModels } from "@/lib/content/company";
import { services } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Services: SaaS, AI, Backend & Full-Stack Development",
  description:
    "Our services: SaaS product development, AI integration and automation, custom software, backend engineering with NestJS and PostgreSQL, Next.js development, Stripe payments, API integrations and ongoing maintenance.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Engineering capabilities for every stage of your product"
        description="We build, modernise and support software for startups, SaaS businesses and technology companies. Here is what we do, the technologies we use and the business problems we solve."
      >
        <nav aria-label="Services" className="mt-10 flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-full border border-border bg-white/[0.03] px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <Container className="divide-y divide-border">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <article
              key={service.slug}
              id={service.slug}
              className="grid scroll-mt-28 gap-10 py-20 lg:grid-cols-12 lg:gap-16"
            >
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-32">
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                      <Icon className="size-5.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-sm text-muted-foreground">
                      {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">{service.title}</h2>
                  <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">{service.description}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {service.technologies.map((t) => (
                      <Badge key={t} variant="tech">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-5 lg:col-span-7">
                <div className="rounded-2xl border border-border bg-card/40 p-7">
                  <h3 className="text-sm font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    Problems we solve
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {service.problems.map((p) => (
                      <li key={p} className="flex gap-3 text-[15px] leading-relaxed">
                        <CircleAlert className="mt-0.5 size-4.5 shrink-0 text-accent" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-card/40 p-7">
                  <h3 className="text-sm font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    What we deliver
                  </h3>
                  <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex gap-3 text-[15px] leading-relaxed">
                        <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-success" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button asChild variant="outline" className="justify-self-start">
                  <Link href="/contact">
                    Discuss {service.title.toLowerCase()} <ArrowRight />
                  </Link>
                </Button>
              </div>
            </article>
          );
        })}
      </Container>

      <Section className="border-t border-border bg-[oklch(0.16_0.013_265)]">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="How we engage"
            title="Flexible engagement models"
            description="Choose the model that fits your stage, budget and roadmap. We'll recommend one honestly during discovery."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {engagementModels.map((m, i) => (
              <div key={m.title} className="rounded-2xl border border-border bg-background/60 p-8">
                <span className="font-mono text-sm text-primary">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{m.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{m.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand title="Not sure which service you need?" description="Tell us about the problem you're solving. We'll recommend the right approach, even if it's a smaller scope than you expected." />
    </>
  );
}
