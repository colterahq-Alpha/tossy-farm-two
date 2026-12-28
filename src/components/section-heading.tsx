import { Emphasis } from "@/components/emphasis";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Section number shown as "(01)". */
  index?: string;
  label: string;
  /** Wrap words in *asterisks* for an italic accent. */
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

/** Editorial section opener: "(01) — Label", then a serif headline. */
export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const onDark = tone == "dark";

  return (
    <div className={cn("max-w-3xl", align == "center" && "mx-auto text-center", className)}>
      <p
        data-aos="fade-up"
        className={cn(
          "flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase",
          align == "center" && "justify-center",
          onDark ? "text-cream/60" : "text-ink/55",
        )}
      >
        {index && <span className={onDark ? "text-lime-400" : "text-brand-700"}>({index})</span>}
        <span aria-hidden className={cn("h-px w-8", onDark ? "bg-cream/30" : "bg-ink/25")} />
        {label}
      </p>
      <h2
        data-aos="fade-up"
        data-aos-delay="80"
        className={cn(
          "mt-6 text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl",
          onDark ? "text-cream" : "text-ink",
        )}
      >
        <Emphasis text={title} className={onDark ? "text-lime-400" : "text-brand-700"} />
      </h2>
      {description && (
        <p
          data-aos="fade-up"
          data-aos-delay="160"
          className={cn("mt-6 max-w-xl text-base leading-relaxed sm:text-lg", align == "center" && "mx-auto", onDark ? "text-cream/70" : "text-ink/65")}
        >
          {description}
        </p>
      )}
    </div>
  );
}
