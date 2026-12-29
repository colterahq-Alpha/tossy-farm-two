import { ScalePhoto } from "@/components/motion/scale-photo";
import { SITE } from "@/lib/farm-content";

export function HomeVision() {
  return (
    <section className="px-2 sm:px-3">
      <div className="relative overflow-hidden rounded-3xl text-white">
        <ScalePhoto
          src="/farm/sow-in-pig-house.jpeg"
          alt="A sow in the covered pig house"
          sizes="100vw"
          className="absolute inset-0"
        />
        <div aria-hidden className="absolute inset-0 bg-black/55" />

        <div className="relative mx-auto flex min-h-[36rem] max-w-page flex-col justify-between gap-16 px-4 py-12 sm:px-6 sm:py-16 lg:min-h-[44rem] lg:px-8">
          <h2 data-aos="fade-up" className="text-2xl">
            Our vision
          </h2>
          <div>
            <p
              data-aos="fade-up"
              className="max-w-5xl font-display text-3xl leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty font-stretch-108% sm:text-5xl lg:text-6xl"
            >
              A future where every family has access to healthy, locally grown food and where sustainable farming
              practices restore and preserve the land for generations to come.
            </p>
            <p data-aos="fade-up" data-aos-delay="100" className="mt-8 text-xl text-balance font-semibold text-lime-400">
              {SITE.motto}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
