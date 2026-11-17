import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";
import { whyChoose } from "@/lib/content/company";

export function WhyChoose() {
  return (
    <Section className="border-t border-border bg-muted/60">
      <Container>
        <SectionHeading
          index="05"
          label="Why Terviq"
          title={
            <>
              A partner, <em>not just</em> a vendor
            </>
          }
          className="max-w-4xl"
        />

        <div className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map(({ title, description }, i) => (
            <div
              key={title}
              className="border-t border-foreground/80 pt-6 pb-12"
            >
              <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 text-2xl font-medium tracking-[-0.03em]">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
