import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
          {eyebrow}
        </p>
      ) : null}
      <Tag className="font-display text-3xl font-medium text-fog sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
        {title}
      </Tag>
      {description ? (
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg sm:leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
