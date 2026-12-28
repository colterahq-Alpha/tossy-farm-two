import { cn } from "@/lib/utils";

type NumberedItem = { title: string; description: string };

type NumberedListProps = {
  items: NumberedItem[];
  columns?: 1 | 2;
  tone?: "light" | "dark";
  className?: string;
};

/** Ruled, numbered rows for lists of reasons, audiences and partners. */
export function NumberedList({ items, columns = 1, tone = "light", className }: NumberedListProps) {
  const onDark = tone == "dark";

  return (
    <ol className={cn("grid grid-cols-1 gap-x-12", columns == 2 && "md:grid-cols-2", className)}>
      {items.map((item, index) => (
        <li
          key={item.title}
          data-aos="fade-up"
          data-aos-delay={(index % (columns * 2)) * 60}
          className={cn(
            "group grid grid-cols-[3rem_1fr] gap-x-4 border-t py-7 sm:grid-cols-[4rem_1fr]",
            onDark ? "border-cream/15" : "border-ink/15",
          )}
        >
          <span
            className={cn(
              "font-serif text-lg italic transition-colors",
              onDark ? "text-lime-400" : "text-brand-700",
            )}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className={cn("text-2xl leading-tight", onDark ? "text-cream" : "text-ink")}>{item.title}</h3>
            <p className={cn("mt-2 max-w-md text-sm leading-relaxed sm:text-base", onDark ? "text-cream/65" : "text-ink/60")}>
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
