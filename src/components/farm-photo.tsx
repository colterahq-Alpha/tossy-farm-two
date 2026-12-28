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

/**
 * Farm photo that fills its parent. The WhatsApp photos have a date stamp burned into the bottom-left,
 * so the image is scaled from the top to push that strip out of the frame.
 */
export function FarmPhoto({ src, alt, sizes, className, imageClassName, eager }: FarmPhotoProps) {
  return (
    <div className={cn("relative overflow-hidden bg-sand", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
        className={cn("origin-top scale-[1.18] object-cover", imageClassName)}
      />
    </div>
  );
}
