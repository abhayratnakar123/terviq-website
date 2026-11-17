import { Container, Section } from "@/components/layout/container";
import { ContactForm } from "@/components/sections/contact-form";
import { SectionHeading } from "@/components/sections/section-heading";
import { siteConfig } from "@/lib/site";

const points = [
  ["Free introductory call", "A focused conversation about your goals, with no obligation."],
  ["Confidential by default", "Happy to sign an NDA before discussing project details."],
  ["Across time zones", "US, UK, EU, Canada, Australia, New Zealand and beyond."],
];

export function ContactSection({ headingAs = "h2", index = "07" }: { headingAs?: "h1" | "h2"; index?: string }) {
  return (
    <Section id="contact" className="border-t border-border">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            as={headingAs}
            index={index}
            label="Contact"
            title={
              <>
                Let&apos;s work <em>together</em>
              </>
            }
            description="Tell us what you're building. We'll review your enquiry and reply with thoughtful questions and clear next steps."
          />

          <dl className="mt-12 border-t border-foreground">
            {points.map(([title, description]) => (
              <div key={title} className="grid gap-1 border-b border-border py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-medium">{title}</dt>
                <dd className="text-muted-foreground">{description}</dd>
              </div>
            ))}
          </dl>

          <p className="label mt-12">Prefer email?</p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-3 inline-block text-2xl font-medium tracking-tight underline decoration-foreground/25 underline-offset-8 transition-colors hover:decoration-signal"
          >
            {siteConfig.email}
          </a>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_40px_80px_-50px_rgba(0,0,0,0.35)] sm:p-10">
            <ContactForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
