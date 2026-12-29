import { FeatureTile } from "@/components/feature-tile";
import { ScalePhoto } from "@/components/motion/scale-photo";
import { WHY_CHOOSE } from "@/lib/farm-content";

/** Photo tile with the title, then the seven reasons: eight tiles that fill a 4x2 grid. */
export function WhyChooseSection() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        <div className="relative flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl p-6 sm:p-7">
          <ScalePhoto
            src="/farm/pig-portrait.jpeg"
            alt="A grower pig at Tossy Farms"
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            className="absolute inset-0"
          />
          <div aria-hidden className="absolute inset-0 bg-black/40" />
          <h2 className="relative text-4xl leading-none text-white">Why choose Tossy Farms?</h2>
        </div>
        <ul className="contents">
          {WHY_CHOOSE.map((item, index) => (
            <FeatureTile key={item.title} item={item} delay={((index + 1) % 4) * 70} />
          ))}
        </ul>
      </div>
    </section>
  );
}
