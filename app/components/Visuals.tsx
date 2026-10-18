import Link from "next/link";
import type { ReactNode } from "react";
export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  );
}
const dimensions: Record<number, [number, number]> = {
  1: [960, 618],
  5: [1125, 1121],
  6: [1500, 1500],
  9: [1200, 1600],
  10: [1068, 1600],
  11: [1067, 1600],
  12: [756, 1024],
  13: [720, 540],
  14: [750, 750],
  17: [1500, 1071],
  19: [1440, 1080],
  28: [1500, 1500],
  30: [1066, 1600],
  32: [1500, 1000],
  39: [403, 604],
  41: [1080, 817],
};
export const photoSource = (image: number) =>
  `/assets/photo-${String(image).padStart(2, "0")}.webp`;
export function Photo({
  image,
  alt,
  eager = false,
}: {
  image: number;
  alt: string;
  eager?: boolean;
}) {
  const [width, height] = dimensions[image];
  return (
    <img
      src={photoSource(image)}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}
export function Duo({
  image,
  alt,
  tone = "pink",
  className = "",
}: {
  image: number;
  alt: string;
  tone?: string;
  className?: string;
}) {
  return (
    <figure className={`duo duo-${tone} ${className}`}>
      <Photo image={image} alt={alt} />
    </figure>
  );
}
export function ActionLink({
  href,
  children,
  className = "btn",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={className}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}
