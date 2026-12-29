import type { Pillar } from "@/lib/farm-content";
import { cn } from "@/lib/utils";

type FeatureTileProps = {
  item: Pillar;
  delay?: number;
  className?: string;
};

/** Rounded tile for a reason, audience or partner type: icon on top, text at the foot. */
export function FeatureTile({ item, delay = 0, className }: FeatureTileProps) {
  return (
    <li
      data-aos="fade-up"
      data-aos-delay={delay}
      className={cn("flex flex-col justify-between gap-10 rounded-3xl bg-mist p-6 sm:min-h-64 sm:p-7", className)}
    >
      <item.icon className="size-9 text-brand-700" strokeWidth={1.75} aria-hidden />
      <div>
        <h3 className="text-2xl leading-tight text-ink">{item.title}</h3>
        <p className="mt-2 text-base leading-relaxed text-ink/70">{item.description}</p>
      </div>
    </li>
  );
}
