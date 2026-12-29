import { FarmPhoto } from "@/components/farm-photo";
import { SectionHeading } from "@/components/section-heading";
import { GALLERY } from "@/lib/farm-content";
import { cn } from "@/lib/utils";

// Seven frames that close up into a full bento on both 2 and 4 columns. Same order as GALLERY.
const FRAMES = ["col-span-2 row-span-2", "row-span-2", "", "", "", "col-span-2", ""];

export function HomeGallery() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="A look around Tossy Farms." />

        <ul className="mt-10 grid auto-rows-[10rem] grid-flow-dense grid-cols-2 gap-3 sm:mt-14 sm:auto-rows-[15rem] sm:gap-4 lg:auto-rows-[18rem] lg:grid-cols-4">
          {GALLERY.slice(0, FRAMES.length).map((photo, index) => (
            <li
              key={photo.src}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 70}
              className={cn("overflow-hidden rounded-3xl", FRAMES[index])}
            >
              <FarmPhoto
                src={photo.src}
                alt={photo.alt}
                sizes={FRAMES[index].includes("col-span-2") ? "(min-width: 1024px) 630px, 100vw" : "(min-width: 1024px) 310px, 50vw"}
                className="size-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
