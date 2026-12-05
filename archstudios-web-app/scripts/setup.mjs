import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sources = JSON.parse(await readFile("content/sources.json", "utf8"));
const fromIndex = process.argv.indexOf("--from");
const sourceDir = fromIndex >= 0 ? process.argv[fromIndex + 1] : ".cache/web";
await mkdir("public/media", { recursive: true });
const media = {};
for (const source of sources) {
  const name = `${source.project}-${source.index}`;
  const input = path.join(sourceDir, source.file);
  try {
    const original = await sharp(input).metadata();
    for (const width of [640, 1280, 1920]) {
      await sharp(input)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 84 })
        .toFile(`public/media/${name}-${width}.webp`);
    }
    const { width, height } = await sharp(input)
      .rotate()
      .resize({ width: 1920, withoutEnlargement: true })
      .toBuffer({ resolveWithObject: true })
      .then(({ info }) => info);
    media[name] = {
      src: `/media/${name}-1920.webp`,
      width,
      height,
      originalWidth: original.width,
      source: source.url,
    };
  } catch (error) {
    throw new Error(
      `Unable to prepare ${source.file}. Supply the original with --from or restore .cache/web. ${error.message}`,
    );
  }
}
await writeFile("content/media.json", JSON.stringify(media, null, 2) + "\n");
console.log(
  `Prepared ${Object.keys(media).length} images in three responsive sizes.`,
);
