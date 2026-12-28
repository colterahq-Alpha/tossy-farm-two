import { cn } from "@/lib/utils";

/** Renders `*word*` in a headline as a serif italic accent. */
export function Emphasis({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);

  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={index} className={cn("font-serif italic", className ?? "text-brand-700")}>
            {part.slice(1, -1)}
          </em>
        ) : (
          part
        ),
      )}
    </>
  );
}
