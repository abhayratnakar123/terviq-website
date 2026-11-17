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
        eyebrow="About Terviq"
        title="We build software that businesses can depend on"
        description="Terviq Technologies is a software development agency serving startups, SaaS businesses and technology companies across the United States, United Kingdom, Europe, Canada, Australia, New Zealand and beyond."
      />

      <Section>
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Who we are" title="An engineering partner for ambitious products" />
          </div>
          <div className="space-y-6 text-[17px] leading-relaxed text-muted-foreground lg:col-span-7">
            <p>
              We exist to help businesses turn ideas into reliable software and keep that
              software healthy as they grow. Our expertise spans SaaS product development, backend
              engineering, full-stack web applications, payment systems, integrations and
              production-ready AI.
            </p>
            <p>
              We work best with teams who care about doing things properly: founders validating a
              new product, SaaS companies scaling an existing platform, and technology businesses
              that need dependable engineering capacity without compromising on quality.
            </p>
            <p className="text-foreground">
              Our tagline sums up how we work: <em className="not-italic text-gradient font-medium">engineering products, delivering progress.</em>
            </p>
          </div>
        </Container>
      </Section>

      <Section className="border-y border-border bg-[oklch(0.16_0.013_265)]">
        <Container>
          <SectionHeading align="center" eyebrow="Our values" title="What guides our work" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-border bg-background/60 p-7">
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Engineering philosophy"
              title="How we think about building software"
            />
          </div>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:col-span-8">
            {philosophy.map((p, i) => (
              <div key={p.title} className="bg-background p-8">
                <span className="font-mono text-sm text-primary">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{p.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-t border-border">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our approach to partnerships"
              title="Long-term relationships, built on trust"
              description="The best software comes from close collaboration. We aim to be the technology partner you keep coming back to."
            />
          </div>
          <ol className="space-y-4 lg:col-span-7">
            {partnership.map((item, i) => (
              <li key={item} className="flex gap-5 rounded-2xl border border-border bg-card/40 p-6">
                <span className="font-mono text-sm text-primary">0{i + 1}</span>
                <p className="text-[16px] leading-relaxed">{item}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Process className="border-t border-border bg-[oklch(0.16_0.013_265)]" />

      <Section>
        <Container className="max-w-4xl">
          <SectionHeading align="center" eyebrow="FAQ" title="Common questions" />
          <div className="mt-12 divide-y divide-border rounded-3xl border border-border bg-card/40">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6 sm:p-7">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
