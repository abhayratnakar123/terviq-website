import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";
import { processSteps } from "@/lib/content/company";

export function Process({ className }: { className?: string }) {
  return (
    <Section className={className}>
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Our development process"
          title="Discover → Plan → Build → Deliver"
          description="A clear, collaborative process that keeps scope, timelines and quality under control from the first conversation to launch and beyond."
        />

        <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* connecting line on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-[34px] right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block"
          />
          {processSteps.map(({ step, title, icon: Icon, description, outputs }) => (
            <li
              key={step}
              className="relative flex flex-col rounded-2xl border border-border bg-card/40 p-7"
            >
              <div className="flex items-center justify-between">
                <span className="relative grid size-11 place-items-center rounded-xl border border-primary/30 bg-background text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-sm text-muted-foreground">{step}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{description}</p>
              <ul className="mt-6 space-y-2 border-t border-border pt-5">
                {outputs.map((o) => (
                  <li key={o} className="flex items-center gap-2.5 text-sm text-foreground/80">
                    <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {o}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
