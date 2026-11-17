import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/layout/container";

export function IntroStatement() {
  return (
    <Section>
      <Container className="grid gap-10 lg:grid-cols-12">
        <p className="label lg:col-span-3">
          <span className="text-foreground">(01)</span> Who we are
        </p>
        <div className="lg:col-span-9">
          <p className="text-[1.75rem] leading-[1.25] font-medium tracking-[-0.025em] text-pretty sm:text-4xl lg:text-[2.9rem]">
            Terviq is a software development agency for startups, SaaS businesses and technology
            companies.{" "}
            <span className="text-muted-foreground">
              We design, build and support the software behind ambitious products, with the rigour
              of an engineering team and the commitment of a{" "}
              <em className="font-serif font-normal text-foreground italic">long-term partner.</em>
            </span>
          </p>
          <Button asChild variant="link" className="mt-10 text-base">
            <Link href="/about">
              More about our approach <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
