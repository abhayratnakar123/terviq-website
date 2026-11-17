import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";
import { services } from "@/lib/content/services";

export function ServicesOverview() {
  return (
    <Section id="services" className="border-t border-border">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            label="Our services"
            title={
              <>
                What we <em>build</em>
              </>
            }
          />
          <p className="max-w-sm text-muted-foreground lg:text-right">
            End-to-end engineering across the full product lifecycle, from first release to
            long-term support.
          </p>
        </div>

        <ul className="mt-16 border-t border-foreground">
          {services.map((service, i) => (
            <li key={service.slug} className="border-b border-border">
              <Link
                href={`/services#${service.slug}`}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 gap-y-3 py-8 transition-colors sm:grid-cols-[4rem_1fr_auto] lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-10"
              >
                <span className="pt-2 font-mono text-sm text-muted-foreground lg:col-span-1 lg:pt-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[1.65rem] leading-tight font-medium tracking-[-0.035em] transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl lg:col-span-5">
                  {service.title}
                  {service.slug === "ai-solutions" && (
                    <span className="ml-3 inline-block -translate-y-1 rounded-full bg-signal px-2.5 py-0.5 align-middle font-mono text-[10px] font-medium tracking-wider text-ink uppercase">
                      New
                    </span>
                  )}
                </h3>
                <p className="col-span-2 col-start-2 max-w-md text-[15px] leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-auto">
                  {service.summary}
                </p>
                <span className="row-start-1 grid size-11 shrink-0 place-items-center justify-self-end rounded-full border border-border transition-all duration-300 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink sm:size-12 lg:col-span-1 lg:row-start-auto">
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
