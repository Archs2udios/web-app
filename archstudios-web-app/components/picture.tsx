import { media } from "@/lib/data";
export function Picture({
  id,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 700px) 100vw, 60vw",
}: {
  id: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const item = media[id];
  if (!item)
    return (
      <div
        className={`image-unavailable ${className}`}
        role="img"
        aria-label={alt}
      >
        Image unavailable
      </div>
    );
  return (
    <picture className={`picture ${className}`}>
      <source
        type="image/webp"
        srcSet={[640, 1280, 1920]
          .map((width) => `/media/${id}-${width}.webp ${width}w`)
          .join(", ")}
        sizes={sizes}
      />
      {/* Responsive assets are generated locally; no runtime image service is required. */}
      <img
        src={item.src}
        alt={alt}
        width={item.width}
        height={item.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
