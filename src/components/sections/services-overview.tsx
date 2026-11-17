import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";
import { services } from "@/lib/content/services";
import { cn } from "@/lib/utils";

export function ServicesOverview() {
  return (
    <Section id="services">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our services"
            title="End-to-end engineering for modern software products"
            description="From product strategy to production support, our expertise covers the full lifecycle of building and scaling software, including AI-powered features."
          />
          <Button asChild variant="outline" className="self-start lg:self-auto">
            <Link href="/services">
              View all services <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            const featured = service.slug === "ai-solutions";
            return (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                className={cn(
                  "group relative flex flex-col gap-5 bg-background p-7 transition-colors hover:bg-card",
                  featured && "bg-[linear-gradient(160deg,oklch(0.65_0.19_262/0.12),transparent_60%)]",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl border border-border bg-white/[0.04] text-primary transition-colors group-hover:border-primary/40">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2.5">
                  <h3 className="flex items-center gap-2 text-[17px] font-semibold tracking-tight">
                    {service.title}
                    {featured && (
                      <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium tracking-wide text-primary uppercase">
                        New
                      </span>
                    )}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm text-foreground/70 transition-colors group-hover:text-primary">
                  Learn more
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
