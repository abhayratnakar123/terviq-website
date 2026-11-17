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
    <div className="relative pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[520px]">
        <div className="bg-grid mask-fade-b absolute inset-0" />
      </div>
      <ContactSection headingAs="h1" />
    </div>
  );
}
