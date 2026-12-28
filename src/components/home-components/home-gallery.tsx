import { RevealPhoto } from "@/components/motion/reveal-photo";
import { SectionHeading } from "@/components/section-heading";
import { GALLERY } from "@/lib/farm-content";

// Varied frames give the masonry columns an editorial rhythm
const FRAMES = ["aspect-4/5", "aspect-4/3", "aspect-square", "aspect-3/4", "aspect-4/3", "aspect-4/5"];

export function HomeGallery() {
  const photos = GALLERY.slice(0, FRAMES.length);

  return (
    <section className="bg-sand/50 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="06" label="On the farm" title="A look around *Tossy Farms.*" />

        <div className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {photos.map((photo, index) => (
            <div key={photo.src} className="mb-8 break-inside-avoid">
              <RevealPhoto
                src={photo.src}
                alt={photo.alt}
                caption={photo.alt}
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                className={FRAMES[index]}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
