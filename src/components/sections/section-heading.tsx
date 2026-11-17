import { cn } from "@/lib/utils";

type Props = {
  /** Small monospace label, e.g. "Services" renders as "(01) Services" when index is set */
  label?: string;
  index?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  as?: "h1" | "h2";
  className?: string;
  size?: "md" | "lg";
};

/**
 * Editorial section header: a monospace index label above a large display title.
 * Wrap words in <em> to render them in the serif italic accent face.
 */
export function SectionHeading({ label, index, title, description, as: Heading = "h2", className, size = "md" }: Props) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      {label && (
        <p className="label flex items-center gap-3">
          {index && <span className="text-foreground">({index})</span>}
          {label}
        </p>
      )}
      <Heading
        className={cn(
          "display text-balance [&_em]:font-serif [&_em]:font-normal [&_em]:tracking-[-0.02em] [&_em]:italic",
          size === "lg" ? "text-5xl sm:text-7xl lg:text-[6.5rem]" : "text-4xl sm:text-5xl lg:text-[4.25rem]",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
