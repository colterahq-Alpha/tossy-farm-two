import Image from "next/image";

import { cn } from "@/lib/utils";

type FarmPhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
};

// Where the animals sit low or off-centre in the frame. Only photos without a date stamp may be moved down.
const FOCUS: Record<string, string> = {
  "/farm/sow-in-pig-house.jpeg": "object-[50%_92%]",
  "/farm/pig-sunlit.jpeg": "object-[88%_50%]",
  "/farm/pig-portrait.jpeg": "object-[70%_60%]",
};

/**
 * Farm photo that fills its parent. The WhatsApp photos have a date stamp burned into the bottom-left,
 * so the image is scaled from the top to push that strip out of the frame.
 */
export function FarmPhoto({ src, alt, sizes, className, imageClassName, eager }: FarmPhotoProps) {
  return (
    <div className={cn("relative overflow-hidden bg-brand-100", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
        className={cn("origin-top scale-[1.18] object-cover", FOCUS[src], imageClassName)}
      />
    </div>
  );
}
