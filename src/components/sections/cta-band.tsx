import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";

export function CtaBand({
  eyebrow = "Have a project in mind?",
  title = (
    <>
      Let&apos;s build it <em>together.</em>
    </>
  ),
}: {
  eyebrow?: string;
  title?: React.ReactNode;
}) {
  return (
    <section className="grain overflow-hidden bg-signal text-ink">
      <Container className="py-24 sm:py-32">
        <p className="font-mono text-xs tracking-[0.08em] uppercase">({eyebrow})</p>
        <Link
          href="/contact"
          className="group mt-8 flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between"
        >
          <h2 className="display text-[clamp(3rem,9vw,8.5rem)] text-balance [&_em]:font-serif [&_em]:font-normal [&_em]:italic">
            {title}
          </h2>
          <span className="grid size-24 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-45 sm:size-36">
            <ArrowUpRight className="size-10 sm:size-14" aria-hidden="true" />
            <span className="sr-only">Contact us</span>
          </span>
        </Link>
      </Container>
    </section>
  );
}
