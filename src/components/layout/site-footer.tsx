import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { services } from "@/lib/content/services";
import { navItems, siteConfig } from "@/lib/site";

const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  const socials = Object.entries(siteConfig.socials).filter(([, href]) => Boolean(href));

  return (
    <footer className="relative border-t border-border bg-[oklch(0.13_0.012_265)]">
      <Container className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            {siteConfig.tagline} We build SaaS products, backend systems and AI-powered software
            for ambitious businesses worldwide.
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-6 inline-flex items-center gap-2 text-sm text-foreground hover:text-primary"
          >
            <Mail className="size-4" />
            {siteConfig.email}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
          <FooterColumn title="Company">
            {navItems.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Services">
            {services.slice(0, 6).map((s) => (
              <FooterLink key={s.slug} href={`/services#${s.slug}`}>
                {s.title}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Serving clients in">
            {siteConfig.regions.map((r) => (
              <li key={r} className="text-sm text-muted-foreground">
                {r}
              </li>
            ))}
          </FooterColumn>
        </div>
      </Container>

      <Container className="flex flex-col gap-4 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {COPYRIGHT_YEAR} {siteConfig.name}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/privacy" className="hover:text-foreground">
            Privacy Policy
          </Link>
          {socials.map(([name, href]) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 capitalize hover:text-foreground"
            >
              {name} <ArrowUpRight className="size-3.5" />
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold tracking-[0.14em] text-foreground/80 uppercase">{title}</h2>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
        {children}
      </Link>
    </li>
  );
}
