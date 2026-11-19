import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout/container";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { engagementModels } from "@/lib/content/company";
import { services } from "@/lib/content/services";
import { caseStudies } from "@/lib/content/case-studies";
import { publishedProjects } from "@/lib/content/projects";

/** Published case studies that demonstrate a given service. */
function workFor(serviceSlug: string) {
  return publishedProjects.filter((p) =>
    caseStudies.some((c) => c.slug === p.slug && c.relatedServices.includes(serviceSlug)),
  );
}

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
        label="Our services"
        title={
          <>
            Engineering for every <em>stage</em> of your product
          </>
        }
        description="We build, modernise and support software for startups, SaaS businesses and technology companies. Here is what we do, the technologies we use and the business problems we solve."
      >
        <nav aria-label="Jump to service">
          <ol className="columns-2 gap-6 text-[15px]">
            {services.map((s, i) => (
              <li key={s.slug} className="mb-2 break-inside-avoid">
                <a href={`#${s.slug}`} className="group flex gap-3 hover:text-foreground">
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  <span className="text-muted-foreground transition-colors group-hover:text-foreground">{s.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageHero>

      {services.map((service, i) => (
        <section
          key={service.slug}
          id={service.slug}
          className={i % 2 === 1 ? "scroll-mt-20 border-t border-border bg-muted/60" : "scroll-mt-20 border-t border-border"}
        >
          <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="label">
                  <span className="text-foreground">({String(i + 1).padStart(2, "0")})</span> Service
                </p>
                <h2 className="display mt-6 text-4xl sm:text-6xl">{service.title}</h2>
                <div className="mt-8 flex flex-wrap gap-2">
                  {service.technologies.map((t) => (
                    <Badge key={t} variant="tech">
                      {t}
                    </Badge>
                  ))}
                </div>
                <Button asChild variant="outline" className="mt-10">
                  <Link href="/contact">
                    Discuss this service <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-xl leading-relaxed text-pretty sm:text-2xl sm:leading-relaxed">{service.description}</p>

              <h3 className="label mt-14">Problems we solve</h3>
              <ul className="mt-5 border-t border-foreground">
                {service.problems.map((p) => (
                  <li key={p} className="flex gap-4 border-b border-border py-4 leading-relaxed">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-[2px] bg-signal" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>

              <h3 className="label mt-14">What we deliver</h3>
              <ul className="mt-5 grid border-t border-foreground sm:grid-cols-2 sm:gap-x-8">
                {service.deliverables.map((d, j) => (
                  <li key={d} className="flex gap-4 border-b border-border py-4 leading-relaxed">
                    <span className="font-mono text-xs leading-7 text-muted-foreground">{String(j + 1).padStart(2, "0")}</span>
                    {d}
                  </li>
                ))}
              </ul>

              {workFor(service.slug).length > 0 && (
                <>
                  <h3 className="label mt-14">See it in practice</h3>
                  <ul className="mt-5 flex flex-wrap gap-3">
                    {workFor(service.slug).map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/work/${p.slug}`}
                          className="inline-flex items-center gap-2 rounded-full border border-foreground/25 px-4 py-2 text-[15px] transition-colors hover:border-signal"
                        >
                          {p.name} case study <ArrowUpRight className="size-4" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </Container>
        </section>
      ))}

      <Section className="theme-ink grain">
        <Container>
          <SectionHeading
            label="How we engage"
            title={
              <>
                Flexible <em>engagement</em> models
              </>
            }
            description="Choose the model that fits your stage, budget and roadmap. We'll recommend one honestly during discovery."
          />
          <div className="mt-16 grid gap-x-10 md:grid-cols-3">
            {engagementModels.map((m, i) => (
              <div key={m.title} className="border-t border-foreground/80 pt-6 pb-10">
                <span className="font-serif text-5xl italic text-signal">0{i + 1}</span>
                <h3 className="mt-8 text-2xl font-medium tracking-[-0.03em]">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{m.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand eyebrow="Not sure which service you need?" title={<>Tell us the <em>problem.</em></>} />
    </>
  );
}
