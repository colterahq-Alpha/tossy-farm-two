import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  description?: string;
  tone?: "light" | "dark";
  className?: string;
};

/** Section opener: one heavy headline, with an optional line of supporting text. */
export function SectionHeading({ title, description, tone = "light", className }: SectionHeadingProps) {
  const onDark = tone == "dark";

  return (
    <div className={cn("max-w-3xl", className)}>
      <h2
        data-aos="fade-up"
        className={cn("text-4xl leading-none text-balance sm:text-5xl lg:text-6xl", onDark ? "text-white" : "text-ink")}
      >
        {title}
      </h2>
      {description && (
        <p
          data-aos="fade-up"
          data-aos-delay="80"
          className={cn("mt-5 max-w-xl text-lg leading-relaxed", onDark ? "text-white/80" : "text-ink/70")}
        >
          {description}
        </p>
      )}
    </div>
  );
}
