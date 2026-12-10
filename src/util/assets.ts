import type { ImageMetadata } from "astro";

// Every image under src/assets, so that the build emits it and we know its public URL.
export const assetImages = import.meta.glob<ImageMetadata>(
  "/src/assets/**/*.{jpg,jpeg,png,webp,avif,gif,svg}",
  { eager: true, import: "default" },
);

/**
 * Turns a content path such as `/src/assets/photo.jpg` into the URL of the built file.
 * Remote and `public/` paths pass through unchanged.
 * A path to a missing asset throws, so that a broken image fails the build.
 */
export function asset(path: string): string;
export function asset(path?: string | null): string | undefined;
export function asset(path?: string | null): string | undefined {
  if (!path) return undefined;
  const key = path.replace(/^\/?(?=src\/assets\/)/, "/");
  if (!key.startsWith("/src/assets/")) return path;
  const image = assetImages[key];
  if (!image) throw new Error(`Missing image: ${path}`);
  return image.src;
}

/** Content paths of all images directly in `src/assets/<folder>/`. */
export function folderImages(folder: string): string[] {
  const prefix = `/src/assets/${folder}/`;
  return Object.keys(assetImages)
    .filter((path) => path.startsWith(prefix))
    .filter((path) => !path.slice(prefix.length).includes("/"))
    .sort();
}
