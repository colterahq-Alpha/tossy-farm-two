import { NumberedList } from "@/components/numbered-list";
import { SectionHeading } from "@/components/section-heading";
import { WHY_CHOOSE } from "@/lib/farm-content";

export function WhyChooseSection({ index }: { index?: string }) {
  return (
    <section className="px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index={index}
              label="Why choose us"
              title="Why choose *Tossy Farms?*"
            />
          </div>
        </div>
        <NumberedList items={WHY_CHOOSE} className="lg:col-span-7" />
      </div>
    </section>
  );
}
