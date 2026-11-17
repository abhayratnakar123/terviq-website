import { Container } from "@/components/layout/container";

export function PageHero({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: React.ReactNode;
  description: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="grain overflow-hidden pt-32 sm:pt-40">
      <Container>
        <div className="flex items-center justify-between gap-6 border-b border-border pb-5">
          <p className="label">({label})</p>
          <p className="label hidden sm:block">Terviq Technologies</p>
        </div>
        <h1 className="display mt-10 max-w-6xl animate-rise text-[clamp(2.9rem,8vw,7.5rem)] text-balance sm:mt-14 [&_em]:font-serif [&_em]:font-normal [&_em]:tracking-[-0.025em] [&_em]:italic">
          {title}
        </h1>
        <div className="mt-12 grid animate-rise gap-8 border-t border-border pt-8 pb-20 [animation-delay:150ms] sm:pb-24 lg:grid-cols-12">
          <p className="text-xl leading-relaxed text-pretty text-muted-foreground lg:col-span-7">{description}</p>
          {children && <div className="lg:col-span-5">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
