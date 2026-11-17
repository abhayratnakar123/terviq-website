import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { LogoMark } from "@/components/layout/logo";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { addressLines, telUrl, whatsappUrl } from "@/lib/contact-links";
import { services } from "@/lib/content/services";
import { navItems, siteConfig } from "@/lib/site";

const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  const socials = Object.entries(siteConfig.socials).filter(([, href]) => Boolean(href));

  return (
    <footer className="theme-ink grain overflow-hidden">
      <Container className="pt-24 sm:pt-32">
        <div className="flex flex-col justify-between gap-10 border-b border-border pb-16 lg:flex-row lg:items-end">
          <div>
            <p className="label">(Start a project)</p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-4 text-5xl font-medium tracking-[-0.04em] sm:text-7xl"
            >
              Let&apos;s work <span className="font-serif font-normal italic">together</span>
              <span className="grid size-12 place-items-center rounded-full bg-signal text-ink transition-transform duration-500 group-hover:rotate-45 sm:size-16">
                <ArrowUpRight className="size-6 sm:size-8" />
              </span>
            </Link>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-xl break-all underline decoration-foreground/30 underline-offset-8 transition-colors hover:decoration-signal sm:text-2xl"
            >
              {siteConfig.email}
            </a>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-lg">
              <a href={telUrl} className="hover:text-signal">
                {siteConfig.phone.display}
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-signal"
              >
                <WhatsAppIcon className="size-4.5 text-[#25D366]" /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="max-w-xs text-muted-foreground">
              A software development agency building SaaS products, backend systems and AI for
              ambitious businesses worldwide.
            </p>
            <h2 className="label mt-10">Office</h2>
            <address className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted-foreground not-italic">
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
          <FooterColumn title="Navigate" className="lg:col-span-2">
            {navItems.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </FooterColumn>
          <FooterColumn title="Services" className="lg:col-span-3">
            {services.map((s) => (
              <FooterLink key={s.slug} href={`/services#${s.slug}`}>
                {s.title}
              </FooterLink>
            ))}
          </FooterColumn>
          <FooterColumn title="Serving" className="lg:col-span-3">
            {siteConfig.regions.map((r) => (
              <li key={r} className="text-[15px] text-muted-foreground">
                {r}
              </li>
            ))}
          </FooterColumn>
        </div>
      </Container>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="select-none">
        <Container>
          <div className="flex items-end gap-[2vw] border-t border-border pt-10">
            <LogoMark className="size-[11vw] max-h-[150px] max-w-[150px] shrink-0" />
            <span className="-mb-[0.2em] text-[20vw] leading-[0.8] font-semibold tracking-[-0.06em] text-foreground/[0.07] lg:text-[17rem]">
              Terviq
            </span>
          </div>
        </Container>
      </div>

      <Container className="flex flex-col gap-4 border-t border-border py-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {COPYRIGHT_YEAR} {siteConfig.name}. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
          <span>{siteConfig.tagline}</span>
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

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="label">{title}</h2>
      <ul className="mt-6 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-[15px] text-muted-foreground transition-colors hover:text-foreground">
        {children}
      </Link>
    </li>
  );
}
