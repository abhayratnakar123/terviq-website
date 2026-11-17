import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout/container";

export function CtaBand({
  title = "Let's build something reliable together.",
  description = "Tell us about your product, your goals and your timeline. We'll respond with clear next steps.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/25 bg-[linear-gradient(135deg,oklch(0.65_0.19_262/0.22),oklch(0.18_0.014_265)_55%,oklch(0.8_0.13_205/0.12))] px-8 py-14 text-center sm:px-16 sm:py-20">
          <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-5 text-lg text-pretty text-muted-foreground">{description}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">
                  Let&apos;s work together <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/work">See our work</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
