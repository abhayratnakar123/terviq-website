import { Activity, BrainCircuit, CreditCard, Database, GitBranch, Server } from "lucide-react";

/**
 * A stylised "system architecture" panel. It is decorative and illustrative,
 * so it shows no fabricated metrics or client data.
 */
export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="glow-border relative rounded-3xl border border-border bg-card/70 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="ml-3 font-mono text-[11px] text-muted-foreground">architecture.ts</span>
        </div>

        <div className="rounded-2xl border border-border bg-background/70 p-5">
          {/* Client layer */}
          <Node icon={GitBranch} label="Next.js App" sub="Web · Dashboard" tone="accent" />

          <Connector />

          {/* API layer */}
          <div className="rounded-xl border border-primary/30 bg-primary/[0.07] p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                <Server className="size-4.5" />
              </span>
              <div>
                <p className="text-sm font-medium">API Gateway</p>
                <p className="font-mono text-[11px] text-muted-foreground">NestJS · TypeScript</p>
              </div>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2 py-0.5 font-mono text-[10px] text-success">
                <Activity className="size-3" /> healthy
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[10.5px] text-muted-foreground">
              {["auth", "billing", "webhooks", "queues", "realtime", "ai"].map((m) => (
                <span key={m} className="rounded-md border border-border bg-white/[0.03] px-2 py-1 text-center">
                  {m}
                </span>
              ))}
            </div>
          </div>

          <Connector split />

          <div className="grid grid-cols-3 gap-2.5">
            <MiniNode icon={Database} label="PostgreSQL" />
            <MiniNode icon={CreditCard} label="Stripe" />
            <MiniNode icon={BrainCircuit} label="LLM / RAG" />
          </div>
        </div>
      </div>

      {/* Floating code chip */}
      <div className="absolute -bottom-6 -left-4 hidden rounded-xl border border-border bg-card/90 px-4 py-3 font-mono text-[11px] shadow-xl backdrop-blur sm:block">
        <span className="text-accent">await</span> <span className="text-foreground">deploy</span>
        <span className="text-muted-foreground">(</span>
        <span className="text-success">&apos;production&apos;</span>
        <span className="text-muted-foreground">)</span>
      </div>
    </div>
  );
}

function Node({
  icon: Icon,
  label,
  sub,
}: {
  icon: React.ElementType;
  label: string;
  sub: string;
  tone?: "accent";
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-white/[0.03] p-4">
      <span className="grid size-9 place-items-center rounded-lg bg-accent/15 text-accent">
        <Icon className="size-4.5" />
      </span>
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="font-mono text-[11px] text-muted-foreground">{sub}</p>
      </div>
    </div>
  );
}

function MiniNode({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-white/[0.03] px-2 py-3.5">
      <Icon className="size-4.5 text-foreground/80" />
      <span className="text-center font-mono text-[10.5px] text-muted-foreground">{label}</span>
    </div>
  );
}

function Connector({ split = false }: { split?: boolean }) {
  return (
    <div className="relative flex h-7 justify-center">
      <span className="w-px bg-gradient-to-b from-border via-primary/50 to-border" />
      {split && <span className="absolute bottom-0 h-px w-2/3 bg-border" />}
    </div>
  );
}
