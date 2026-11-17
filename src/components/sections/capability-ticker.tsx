const items = [
  "SaaS Product Development",
  "AI Integration",
  "Backend Engineering",
  "Next.js & React",
  "Stripe Payments",
  "API Integrations",
  "Custom Software",
  "Technical Support",
];

/** Full-bleed ink band with a slow marquee of capabilities, alternating sans and serif italic. */
export function CapabilityTicker() {
  const loop = [...items, ...items];
  return (
    <div className="theme-ink overflow-hidden border-y border-border py-7 sm:py-9" aria-label="Our capabilities">
      <ul className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {loop.map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= items.length}
            className="flex items-center text-3xl whitespace-nowrap sm:text-5xl"
          >
            <span className={i % 2 ? "font-serif italic" : "font-medium tracking-[-0.035em]"}>{item}</span>
            <span className="mx-8 inline-block size-3 rounded-[3px] bg-signal sm:mx-12 sm:size-4" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}
