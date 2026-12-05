import type { Metadata } from "next";
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://archstudios.co.in"
).replace(/\/$/, "");
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = "/media/ozark-hotels-forest-folklore-2-1920.webp",
): Metadata {
  return {
    title: { absolute: `${title} · Arch Studios` },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · Arch Studios`,
      description,
      url: `${siteUrl}${path}`,
      images: [{ url: image }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
