import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = {
  title: "Contact Us: Discuss Your Project",
  description:
    "Tell us about your SaaS product, AI initiative or software project. Terviq Technologies works with clients across the US, UK, EU, Canada, Australia and New Zealand.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="grain pt-12 sm:pt-16">
      <ContactSection headingAs="h1" index="01" />
    </div>
  );
}
