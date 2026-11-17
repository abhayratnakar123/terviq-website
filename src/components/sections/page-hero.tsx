import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border pt-36 pb-20 sm:pt-44 sm:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-fade-b absolute inset-0" />
        <div className="absolute -top-48 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.65_0.19_262/0.22),transparent)] blur-2xl" />
      </div>
      <Container className="relative">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} className="max-w-4xl animate-fade-up" />
        {children}
      </Container>
    </section>
  );
}
