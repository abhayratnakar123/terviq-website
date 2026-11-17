import { ArrowUpRight, CalendarClock, Mail, MapPin, Phone } from "lucide-react";

import { Container, Section } from "@/components/layout/container";
import { ContactForm } from "@/components/sections/contact-form";
import { SectionHeading } from "@/components/sections/section-heading";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { addressLines, bookingHref, mapsUrl, telUrl, whatsappUrl } from "@/lib/contact-links";
import { siteConfig } from "@/lib/site";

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
            description="Tell us what you're building. Send the form, book a call or message us on WhatsApp, whichever suits you best."
          />

          {/* Direct channels */}
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl bg-ink p-5 text-paper transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon className="size-5.5" />
              </span>
              <span>
                <span className="block font-medium">Chat on WhatsApp</span>
                <span className="block text-sm text-paper/60">Usually the fastest reply</span>
              </span>
              <ArrowUpRight className="ml-auto size-4 opacity-60 transition-transform group-hover:rotate-45" aria-hidden="true" />
            </a>
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl bg-signal p-5 text-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-paper">
                <CalendarClock className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-medium">Book a call</span>
                <span className="block text-sm text-ink/70">Free 30-minute intro</span>
              </span>
              <ArrowUpRight className="ml-auto size-4 opacity-60 transition-transform group-hover:rotate-45" aria-hidden="true" />
            </a>
          </div>

          <dl className="mt-10 border-t border-foreground">
            <ContactRow icon={Phone} label="Phone">
              <a href={telUrl} className="hover:text-accent-text">
                {siteConfig.phone.display}
              </a>
            </ContactRow>
            <ContactRow icon={Mail} label="Email">
              <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-accent-text">
                {siteConfig.email}
              </a>
            </ContactRow>
            <ContactRow icon={MapPin} label="Office">
              <address className="not-italic">
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Get directions <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </ContactRow>
          </dl>

          <p className="mt-8 text-sm text-muted-foreground">
            Working with clients across the US, UK, EU, Canada, Australia and New Zealand. Happy to sign
            an NDA before we talk details.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_40px_80px_-50px_rgba(0,0,0,0.35)] sm:p-10">
            <h2 className="text-2xl font-medium tracking-[-0.03em]">Send us a project brief</h2>
            <p className="mt-2 mb-8 text-muted-foreground">Share a few details and we&apos;ll reply with clear next steps.</p>
            <ContactForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-border py-5 sm:grid-cols-[2.5rem_6rem_1fr]">
      <dt className="contents">
        <Icon className="mt-0.5 size-5 text-muted-foreground" aria-hidden="true" />
        <span className="label hidden pt-1 sm:block">{label}</span>
      </dt>
      <dd className="text-[17px] leading-relaxed">
        <span className="sr-only">{label}: </span>
        {children}
      </dd>
    </div>
  );
}
