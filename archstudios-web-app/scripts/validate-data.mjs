import { readFile, access } from "node:fs/promises";
const seed = JSON.parse(await readFile("content/seed.json", "utf8"));
const media = JSON.parse(await readFile("content/media.json", "utf8"));
const slugs = new Set();
for (const project of seed.projects) {
  if (slugs.has(project.slug) || !/^[a-z0-9-]+$/.test(project.slug))
    throw new Error(`Invalid or duplicate project slug: ${project.slug}`);
  slugs.add(project.slug);
  if (
    !project.images.length ||
    !project.images.some((image) => image.id === project.cover)
  )
    throw new Error(`Missing cover or gallery: ${project.slug}`);
  for (const image of project.images) {
    if (
      !media[image.id] ||
      !["Drawn", "Rendered", "Built"].includes(image.stage)
    )
      throw new Error(`Invalid media reference: ${image.id}`);
    for (const size of [640, 1280, 1920])
      await access(`public/media/${image.id}-${size}.webp`);
  }
}
if (seed.studio.phoneHref.includes("9876543210"))
  throw new Error("Replace the README placeholder phone number.");
for (const collection of [seed.services, seed.journals]) {
  if (new Set(collection.map((entry) => entry.slug)).size !== collection.length)
    throw new Error("Duplicate content slugs.");
}
for (const post of seed.journals) {
  if (!media[post.image])
    throw new Error(`Missing journal image: ${post.slug}`);
  if (
    post.blocks.some(
      (block) =>
        !["paragraph", "heading", "quote", "list"].includes(block.type),
    )
  )
    throw new Error(`Unknown journal block: ${post.slug}`);
}
console.log(
  `Verified ${slugs.size} projects, ${Object.keys(media).length} images and all responsive variants.`,
);
