import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { whatsappUrl } from "@/lib/contact-links";

const disciplines = ["SaaS Products", "AI & Automation", "Backend Systems", "Payments & APIs"];

export function Hero() {
  return (
    <section className="grain relative overflow-hidden pt-32 sm:pt-40">
      <Container>
        <div className="flex animate-rise items-center justify-between gap-6 border-b border-border pb-5">
          <p className="label">(Software development agency)</p>
          <p className="label hidden sm:block">US · UK · EU · CA · AU · NZ</p>
        </div>

        <h1 className="display mt-10 text-[clamp(3rem,8.2vw,9.25rem)] sm:mt-14">
          <span className="block animate-rise [animation-delay:60ms]">Engineering products.</span>
          <span className="block animate-rise [animation-delay:160ms]">
            <em className="font-serif font-normal tracking-[-0.025em] italic">Delivering</em> progress
            <span className="text-signal">.</span>
          </span>
        </h1>

        <div className="mt-14 grid animate-rise gap-10 border-t border-border pt-10 [animation-delay:280ms] sm:mt-20 lg:grid-cols-12 lg:gap-8">
          <p className="max-w-xl text-xl leading-relaxed text-pretty sm:text-2xl lg:col-span-6">
            We help ambitious businesses build reliable software products, modernize backend
            systems, and bring ideas to life through thoughtful engineering.
          </p>

          <div className="flex flex-col gap-8 lg:col-span-5 lg:col-start-8">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {disciplines.map((d, i) => (
                <li key={d} className="flex items-baseline gap-3 text-[15px]">
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  {d}
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/contact">
                  Discuss Your Project <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <WhatsAppIcon className="size-4.5 text-[#1fa855]" />
              Prefer to chat? <span className="underline underline-offset-4">Message us on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-20 flex items-center justify-between pb-8 sm:mt-28">
          <p className="label">Your technology partner for SaaS product development</p>
          <ArrowDown className="size-4 animate-bounce text-muted-foreground" aria-hidden="true" />
        </div>
      </Container>
    </section>
  );
}
