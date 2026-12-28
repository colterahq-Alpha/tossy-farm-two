import { OPERATIONS } from "@/lib/farm-content";

/** A slow band of operation names, as in a magazine running header. */
export function HomeMarquee() {
  // Rendered twice so the -50% loop is seamless; the copy is hidden from screen readers
  const loop = [...OPERATIONS, ...OPERATIONS];

  return (
    <div className="mt-20 overflow-hidden bg-brand-900 py-6 sm:mt-28 sm:py-8">
      <ul className="flex w-max animate-marquee items-center">
        {loop.map((operation, index) => (
          <li
            key={`${operation.slug}-${index}`}
            aria-hidden={index >= OPERATIONS.length}
            className="flex items-center gap-8 pr-8 font-serif text-3xl whitespace-nowrap text-cream italic sm:gap-10 sm:pr-10 sm:text-5xl"
          >
            {operation.title}
            <operation.icon className="size-8 shrink-0 text-lime-400 sm:size-10" />
          </li>
        ))}
      </ul>
    </div>
  );
}
