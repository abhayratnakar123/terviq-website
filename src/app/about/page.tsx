import type { Metadata } from "next";

import { Container, Section } from "@/components/layout/container";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Process } from "@/components/sections/process";
import { SectionHeading } from "@/components/sections/section-heading";
import { faqs, values } from "@/lib/content/company";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Terviq Technologies is a software development agency helping startups and SaaS businesses build reliable products. Learn about our values, engineering philosophy and approach to partnerships.",
  alternates: { canonical: "/about" },
};

const philosophy = [
  {
    title: "Simplicity is a feature",
    description:
      "We choose the simplest architecture that meets today's needs and leaves room for tomorrow's. Complexity has to earn its place.",
  },
  {
    title: "Correctness before cleverness",
    description:
      "Strong typing, validation at the boundaries, automated tests and careful handling of money, data and edge cases.",
  },
  {
    title: "Built to be handed over",
    description:
      "Readable code, consistent conventions and documentation mean your product never depends on a single person's memory.",
  },
  {
    title: "Observable in production",
    description:
      "Logging, monitoring and alerting are part of the build, not an afterthought, so issues are found before your customers find them.",
  },
];

const partnership = [
  "We start by understanding your business goals, not just the feature list.",
  "We give honest estimates and flag risks early, including when something isn't worth building.",
  "You get regular demos, written progress updates and full visibility of the code.",
  "You own your code and intellectual property, with no lock-in.",
  "We stay available after launch for support, iteration and technical guidance.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Terviq"
        title={
          <>
            We build software businesses can <em>depend on</em>
          </>
        }
        description="Terviq Technologies is a software development agency serving startups, SaaS businesses and technology companies across the United States, United Kingdom, Europe, Canada, Australia, New Zealand and beyond."
      />

      <Section className="border-t border-border">
        <Container className="grid gap-10 lg:grid-cols-12">
          <p className="label lg:col-span-3">
            <span className="text-foreground">(01)</span> Who we are
          </p>
          <div className="space-y-8 lg:col-span-9">
            <p className="text-[1.75rem] leading-[1.25] font-medium tracking-[-0.025em] text-pretty sm:text-4xl">
              We exist to help businesses turn ideas into reliable software, and to keep that software
              healthy as they grow.
            </p>
            <div className="grid gap-8 text-lg leading-relaxed text-muted-foreground md:grid-cols-2">
              <p>
                Our expertise spans SaaS product development, backend engineering, full-stack web
                applications, payment systems, integrations and production-ready AI.
              </p>
              <p>
                We work best with teams who care about doing things properly: founders validating a new
                product, SaaS companies scaling a platform, and technology businesses that need
                dependable engineering capacity.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-border bg-muted/60">
        <Container>
          <SectionHeading
            index="02"
            label="Our values"
            title={
              <>
                What <em>guides</em> our work
              </>
            }
          />
          <div className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ title, description }, i) => (
              <div key={title} className="border-t border-foreground/80 pt-6 pb-10">
                <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-2xl font-medium tracking-[-0.03em]">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="theme-ink grain">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="03"
              label="Engineering philosophy"
              title={
                <>
                  How we think about <em>building software</em>
                </>
              }
            />
          </div>
          <ol className="border-t border-foreground/80 lg:col-span-6 lg:col-start-7">
            {philosophy.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-border py-8">
                <span className="font-serif text-3xl text-signal italic">{i + 1}</span>
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.03em]">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{p.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="04"
              label="Our approach to partnerships"
              title={
                <>
                  Long-term relationships, <em>built on trust</em>
                </>
              }
              description="The best software comes from close collaboration. We aim to be the technology partner you keep coming back to."
            />
          </div>
          <ol className="border-t border-foreground lg:col-span-6 lg:col-start-7">
            {partnership.map((item, i) => (
              <li key={item} className="flex gap-6 border-b border-border py-6">
                <span className="font-mono text-sm leading-7 text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-lg leading-relaxed">{item}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Process index="05" />

      <Section className="border-t border-border">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="06"
              label="FAQ"
              title={
                <>
                  Common <em>questions</em>
                </>
              }
            />
          </div>
          <div className="border-t border-foreground lg:col-span-6 lg:col-start-7">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-border py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-medium tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-lg transition-all duration-300 group-open:rotate-45 group-open:border-signal group-open:bg-signal">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
