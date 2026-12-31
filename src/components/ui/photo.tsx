import Image from "next/image";
import type { SitePhoto } from "@/types";

type PhotoProps = {
  photo: SitePhoto;
  /** Classes for the frame, which must set a height or an aspect ratio. */
  className?: string;
  imageClassName?: string;
  sizes: string;
  /** For the main image at the top of a page. */
  eager?: boolean;
  /** Set when the photograph sits behind text and adds no information. */
  decorative?: boolean;
};

export function Photo({
  photo,
  className = "",
  imageClassName = "",
  sizes,
  eager = false,
  decorative = false,
}: PhotoProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <Image
        src={photo.src}
        alt={decorative ? "" : photo.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className={`object-cover ${imageClassName}`}
      />
    </div>
  );
}
