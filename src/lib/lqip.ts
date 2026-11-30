import lqipMap from "@/data/lqip.json";

/**
 * Blur placeholders for the site's static images.
 *
 * A 24px WebP, inlined as base64, paints immediately and cross-fades to the
 * real image. It removes the pop-in on image-heavy views such as the project
 * grid, where several screenshots load at once.
 *
 * Regenerate with `node scripts/generate-lqip.mjs` after adding or replacing
 * an image under public/images/projects or public/images/profile. The map is
 * checked in so the build never has to run sharp.
 *
 * Gallery images are not covered: they are produced at runtime and served from
 * a bind mount, so their placeholder belongs in the gallery manifest.
 */
const MAP = lqipMap as Record<string, string>;

/**
 * Props to spread onto a next/image for a known static src.
 *
 * Returns an empty object for anything unknown, so an image with no
 * placeholder renders exactly as before rather than failing. Passing
 * `placeholder="blur"` without a `blurDataURL` would throw, which is why the
 * two are always returned together.
 */
export function blurProps(
  src: string,
): { placeholder: "blur"; blurDataURL: string } | Record<string, never> {
  const blurDataURL = MAP[src];
  return blurDataURL ? { placeholder: "blur", blurDataURL } : {};
}
