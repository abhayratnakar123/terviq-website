import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/content/projects";
import { cn } from "@/lib/utils";

const accents = {
  blue: {
    glow: "bg-[radial-gradient(closest-side,oklch(0.65_0.19_262/0.35),transparent)]",
    text: "text-primary",
  },
  emerald: {
    glow: "bg-[radial-gradient(closest-side,oklch(0.75_0.15_160/0.3),transparent)]",
    text: "text-success",
  },
} as const;

export function ProjectCard({ project }: { project: Project }) {
  const accent = accents[project.accent];

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card/50 transition-colors hover:border-white/20"
    >
      {/* Abstract cover: no product screenshots, so nothing is misrepresented */}
      <div className="relative h-56 overflow-hidden border-b border-border sm:h-64">
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div
          className={cn(
            "absolute -top-10 left-1/2 h-72 w-[130%] -translate-x-1/2 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-90",
            accent.glow,
          )}
        />
        <div className="absolute inset-0 flex flex-col justify-end p-7">
          <p className={cn("font-mono text-xs tracking-[0.16em] uppercase", accent.text)}>
            {project.category}
          </p>
          <p className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{project.name}</p>
        </div>
        <span className="absolute top-6 right-6 grid size-11 place-items-center rounded-full border border-border bg-background/60 backdrop-blur transition-all group-hover:border-white/30 group-hover:bg-white group-hover:text-background">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-7">
        <p className="text-[15px] leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-2">
          {project.stack.slice(0, 6).map((tech) => (
            <Badge key={tech} variant="tech">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
      <span className="sr-only">Read the {project.name} case study</span>
    </Link>
  );
}
