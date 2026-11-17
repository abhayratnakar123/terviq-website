import type { Metadata } from "next";

import { Container, Section } from "@/components/layout/container";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects and uses personal data submitted through this website.`,
  alternates: { canonical: "/privacy" },
};

/*
 * NOTE: This is a starting template, not legal advice. Have it reviewed
 * for your jurisdiction before launch (GDPR / UK GDPR / CCPA / Australian Privacy Act).
 */
export default function PrivacyPage() {
  return (
    <Section className="pt-36 sm:pt-44">
      <Container className="max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: November 2026</p>

        <div className="mt-12 space-y-10 text-[16px] leading-relaxed text-muted-foreground [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground">
          <section>
            <h2>Who we are</h2>
            <p>
              {siteConfig.name} (&quot;we&quot;, &quot;us&quot;) is a software development agency.
              This policy explains how we handle personal data submitted through this website.
            </p>
          </section>
          <section>
            <h2>What we collect</h2>
            <p>
              When you use our contact form we collect your name, email address, and any optional
              details you choose to provide, such as company, country, project type, budget range
              and message.
            </p>
          </section>
          <section>
            <h2>How we use it</h2>
            <p>
              We use this information solely to respond to your enquiry and discuss a potential
              engagement. Our lawful basis is your consent and our legitimate interest in responding
              to business enquiries. We do not sell your data or use it for unrelated marketing.
            </p>
          </section>
          <section>
            <h2>Retention</h2>
            <p>
              We keep enquiry data only as long as necessary to handle your request and any
              resulting engagement, after which it is deleted.
            </p>
          </section>
          <section>
            <h2>Your rights</h2>
            <p>
              Depending on where you live, including the EU, UK, US states such as California,
              Canada, Australia and New Zealand, you may have the right to access, correct,
              delete or restrict use of your personal data. To exercise these rights, email{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-foreground underline underline-offset-4">
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
          <section>
            <h2>Third-party processors</h2>
            <p>
              This website is hosted on Vercel, and contact submissions may be delivered via an
              email service provider. These providers process data on our behalf under their own
              data protection terms.
            </p>
          </section>
          <section>
            <h2>Contact</h2>
            <p>
              Questions about this policy can be sent to{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-foreground underline underline-offset-4">
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
