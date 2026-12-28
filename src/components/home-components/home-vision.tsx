import { RevealText } from "@/components/motion/reveal-text";
import { SITE } from "@/lib/farm-content";

export function HomeVision() {
  const words = SITE.motto.split(". ").map((word) => word.replace(/\.$/, ""));

  return (
    <section className="bg-brand-900 px-4 py-28 text-cream sm:px-6 sm:py-40 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        <p
          data-aos="fade-up"
          className="text-xs font-semibold tracking-[0.18em] text-cream/55 uppercase"
        >
          <span className="text-lime-400">&#9632;</span>&nbsp;&nbsp;Our vision
        </p>
        <RevealText
          as="blockquote"
          text="A future where every family has access to *healthy, locally grown food* and where sustainable farming practices restore and preserve the land for generations to come."
          accentClassName="text-lime-400"
          className="mt-8 font-serif text-3xl leading-[1.2] text-balance sm:text-5xl lg:text-[3.6rem]"
        />
        <ul className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-serif text-lg text-cream/80 italic sm:text-xl">
          {words.map((word, index) => (
            <li key={word} data-aos="fade-up" data-aos-delay={index * 100} className="flex items-center gap-6">
              {index > 0 && <span aria-hidden className="size-1.5 rounded-full bg-lime-400" />}
              {word}.
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
