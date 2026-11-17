import { CalendarClock, Globe2, Lock, Mail } from "lucide-react";

import { Container, Section } from "@/components/layout/container";
import { ContactForm } from "@/components/sections/contact-form";
import { SectionHeading } from "@/components/sections/section-heading";
import { siteConfig } from "@/lib/site";

const points = [
  {
    icon: CalendarClock,
    title: "Free introductory call",
    description: "A focused conversation about your goals, with no obligation.",
  },
  {
    icon: Lock,
    title: "Confidential by default",
    description: "Happy to sign an NDA before discussing project details.",
  },
  {
    icon: Globe2,
    title: "Working across time zones",
    description: "US, UK, EU, Canada, Australia, New Zealand and beyond.",
  },
];

export function ContactSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <Section id="contact">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            as={headingAs}
            eyebrow="Contact"
            title="Let's work together"
            description="Tell us what you're building. We'll review your enquiry and reply with thoughtful questions and clear next steps."
          />

          <ul className="mt-10 space-y-6">
            {points.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-white/[0.03] text-primary">
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-10 inline-flex items-center gap-2.5 rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Mail className="size-4" aria-hidden="true" />
            Prefer email? {siteConfig.email}
          </a>
        </div>

        <div className="relative lg:col-span-7">
          <div className="rounded-3xl border border-border bg-card/50 p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
