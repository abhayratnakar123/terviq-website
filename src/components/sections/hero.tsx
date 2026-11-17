import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { HeroVisual } from "@/components/sections/hero-visual";

const assurances = [
  "SaaS, backend & AI engineering",
  "Clear scope and transparent estimates",
  "NDA-friendly, you own the IP",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-fade-b absolute inset-0" />
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.65_0.19_262/0.28),transparent)] blur-2xl" />
        <div className="absolute top-40 right-[-10%] h-[380px] w-[480px] rounded-full bg-[radial-gradient(closest-side,oklch(0.8_0.13_205/0.14),transparent)] blur-2xl" />
      </div>

      <Container className="relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Badge variant="outline" className="animate-fade-up gap-2 bg-white/[0.03] py-1.5 backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success/70" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            Your Technology Partner for SaaS Product Development
          </Badge>

          <h1 className="mt-7 animate-fade-up text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-[4.25rem] [animation-delay:80ms]">
            Engineering products.{" "}
            <span className="text-gradient">Delivering progress.</span>
          </h1>

          <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl [animation-delay:160ms]">
            We help ambitious businesses build reliable software products, modernize backend
            systems, and bring ideas to life through thoughtful engineering.
          </p>

          <div className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row [animation-delay:240ms]">
            <Button asChild size="lg">
              <Link href="/contact">
                Discuss Your Project <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>

          <ul className="mt-10 flex animate-fade-up flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6 [animation-delay:320ms]">
            {assurances.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="size-4 text-success" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up [animation-delay:200ms] lg:col-span-5">
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
