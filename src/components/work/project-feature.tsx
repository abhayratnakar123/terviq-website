import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { ProjectVisual } from "@/components/work/project-visual";
import type { Project } from "@/lib/content/projects";
import { cn } from "@/lib/utils";

export function ProjectFeature({ project, index, reverse = false }: { project: Project; index: number; reverse?: boolean }) {
  return (
    <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <Link
        href={`/work/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={cn("block overflow-hidden rounded-2xl lg:col-span-7", reverse && "lg:order-2")}
      >
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.02]">
          <ProjectVisual project={project} />
        </div>
      </Link>

      <div className={cn("lg:col-span-5", reverse && "lg:order-1")}>
        <p className="label flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="text-foreground">({String(index + 1).padStart(2, "0")})</span>
          {project.category}
          {project.tag && (
            <span className="rounded-full border border-border px-2 py-0.5 text-[10px]">{project.tag}</span>
          )}
        </p>
        <h3 className="display mt-5 text-5xl sm:text-6xl">
          <Link href={`/work/${project.slug}`} className="transition-colors hover:text-signal">
            {project.name}
          </Link>
        </h3>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.scope.map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-[15px] font-medium transition-colors hover:border-signal"
          >
            Read case study <ArrowUpRight className="size-4" />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-[15px] text-muted-foreground transition-colors hover:border-signal hover:text-foreground"
            >
              Visit live site <ArrowUpRight className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
