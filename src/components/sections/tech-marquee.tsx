import { techStack } from "@/lib/content/services";

export function TechMarquee() {
  const items = [...techStack, ...techStack];
  return (
    <div className="border-y border-border py-8">
      <p className="mb-6 text-center font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
        Technologies we build with
      </p>
      <div className="mask-fade-x relative overflow-hidden">
        <ul className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {items.map((tech, i) => (
            <li
              key={`${tech}-${i}`}
              aria-hidden={i >= techStack.length}
              className="rounded-full border border-border bg-white/[0.02] px-5 py-2 text-sm whitespace-nowrap text-foreground/75"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
