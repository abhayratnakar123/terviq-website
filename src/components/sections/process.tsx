import { Container, Section } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";
import { processSteps } from "@/lib/content/company";
import { cn } from "@/lib/utils";

export function Process({ className, index = "06" }: { className?: string; index?: string }) {
  return (
    <Section className={cn("border-t border-border", className)}>
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index={index}
            label="Our development process"
            title={
              <>
                Discover, plan, build, <em>deliver</em>
              </>
            }
          />
          <p className="max-w-sm text-muted-foreground lg:text-right">
            A clear, collaborative process that keeps scope, timelines and quality under control.
          </p>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden border-t border-foreground md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map(({ step, title, description, outputs }, i) => (
            <li key={step} className="relative border-b border-border pt-8 pb-10 md:pr-8 lg:border-b-0 lg:[&:not(:last-child)]:border-r lg:[&:not(:first-child)]:pl-8">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-7xl leading-none italic">{step}</span>
                {i < processSteps.length - 1 && (
                  <span className="hidden font-mono text-sm text-muted-foreground lg:block" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
              <h3 className="mt-10 text-3xl font-medium tracking-[-0.035em]">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
              <ul className="mt-8 space-y-2">
                {outputs.map((o) => (
                  <li key={o} className="flex items-center gap-3 text-sm">
                    <span className="size-1.5 rounded-[2px] bg-signal" aria-hidden="true" />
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
