import Image from "next/image";
import { BadgeCheck, Bell, CalendarDays, Car, MapPin, ShieldCheck } from "lucide-react";

import type { Project } from "@/lib/content/projects";
import { cn } from "@/lib/utils";

/**
 * Case study visual. Projects with a real screenshot render it inside a browser
 * frame. Otherwise an abstract, illustrative visual is shown (no real names
 * or data) so nothing is misrepresented.
 */
export function ProjectVisual({
  project,
  className,
  priority = false,
}: {
  project: Pick<Project, "slug" | "image" | "liveUrl">;
  className?: string;
  priority?: boolean;
}) {
  if (project.image) {
    const host = project.liveUrl ? new URL(project.liveUrl).host : "";
    return (
      <div className={cn("relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#1a1a18] sm:aspect-[16/11]", className)}>
        <div className="flex h-9 items-center gap-2 border-b border-white/10 bg-[#232321] px-4">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          {host && (
            <span className="mx-auto truncate rounded-md bg-white/5 px-3 py-0.5 font-mono text-[11px] text-white/50">
              {host}
            </span>
          )}
        </div>
        <div className="relative h-[calc(100%-2.25rem)]">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn("relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/11]", className)}
    >
      {project.slug === "ridejoy" ? <RideJoyVisual /> : project.slug === "guardianflow" ? <GuardianFlowVisual /> : null}
      <span className="absolute right-4 bottom-4 rounded-full bg-black/40 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white/80 uppercase backdrop-blur">
        Illustrative
      </span>
    </div>
  );
}

function RideJoyVisual() {
  return (
    <div className="absolute inset-0 bg-[#e7dfcf]">
      {/* topographic map lines */}
      <svg className="absolute inset-0 size-full text-[#b9a985]" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={i}
            d={`M-20 ${40 + i * 30} C 80 ${10 + i * 32}, 160 ${90 + i * 26}, 260 ${40 + i * 30} S 380 ${70 + i * 28}, 440 ${30 + i * 31}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity={0.55}
          />
        ))}
        <path d="M30 260 C 120 200, 180 230, 230 150 S 330 80, 380 40" fill="none" stroke="#2f4a35" strokeWidth="2.5" strokeDasharray="6 6" />
      </svg>

      {[
        ["14%", "68%"],
        ["52%", "44%"],
        ["86%", "14%"],
      ].map(([left, top], i) => (
        <span key={i} className="absolute -translate-x-1/2 -translate-y-full" style={{ left, top }}>
          <span className="grid size-9 place-items-center rounded-full rounded-br-none bg-[#2f4a35] text-[#e7dfcf] shadow-lg rotate-45">
            <MapPin className="size-4 -rotate-45" />
          </span>
        </span>
      ))}

      {/* booking card */}
      <div className="absolute top-[8%] left-[6%] w-[52%] min-w-[190px] rounded-xl bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]">
        <div className="h-16 rounded-lg bg-[linear-gradient(135deg,#2f4a35,#6b8f5e)] sm:h-20" />
        <p className="mt-3 text-[13px] font-semibold text-ink">Countryside stay & stabling</p>
        <p className="mt-0.5 text-[11px] text-neutral-500">Paddock · Trail access · 2 stalls</p>
        <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3">
          <span className="flex items-center gap-1.5 text-[11px] text-neutral-600">
            <CalendarDays className="size-3.5" /> 3 nights
          </span>
          <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-medium text-white">Request to book</span>
        </div>
      </div>

      {/* payout chip */}
      <div className="absolute right-[6%] bottom-[12%] flex items-center gap-2.5 rounded-xl bg-ink px-4 py-3 text-white shadow-xl">
        <BadgeCheck className="size-4 text-[#9fd18b]" />
        <div>
          <p className="text-[11px] font-medium">Host payout scheduled</p>
          <p className="font-mono text-[10px] text-white/60">via Stripe Connect</p>
        </div>
      </div>
    </div>
  );
}

function GuardianFlowVisual() {
  const rows = [
    { lane: "Car line · Zone A", status: "Verified", tone: "bg-[#d7f0e0] text-[#17663a]" },
    { lane: "Walkers · Zone C", status: "Released", tone: "bg-[#e3e7ff] text-[#3241a8]" },
    { lane: "Car line · Zone B", status: "Arriving", tone: "bg-[#fff1d6] text-[#8a5a00]" },
    { lane: "Bus · Zone D", status: "Verified", tone: "bg-[#d7f0e0] text-[#17663a]" },
  ];
  return (
    <div className="absolute inset-0 bg-[#1b2a4a]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(120,150,255,0.35),transparent_55%)]" />

      <div className="absolute top-[9%] left-[6%] w-[62%] min-w-[220px] rounded-xl bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold text-ink">Dismissal · Live</p>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#17663a]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#17663a]" /> realtime
          </span>
        </div>
        <ul className="mt-3 divide-y divide-neutral-100">
          {rows.map((r, i) => (
            <li key={i} className="flex items-center justify-between py-2">
              <span className="flex items-center gap-2 text-[11px] text-neutral-600">
                <Car className="size-3.5 text-neutral-400" />
                {r.lane}
              </span>
              <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", r.tone)}>{r.status}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute right-[6%] bottom-[30%] w-[44%] min-w-[170px] rounded-xl bg-white/95 p-3.5 shadow-xl">
        <div className="flex items-start gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#ffe3d9] text-[#c93a0c]">
            <Bell className="size-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-ink">Pickup needs review</p>
            <p className="text-[10px] text-neutral-500">Not on authorised list · escalated</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[10%] left-[6%] flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-[11px] text-white backdrop-blur">
        <ShieldCheck className="size-3.5 text-[#8fe0b0]" /> Custody rules enforced · audit logged
      </div>
    </div>
  );
}
