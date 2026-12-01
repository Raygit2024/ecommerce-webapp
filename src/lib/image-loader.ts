"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * Global next/image loader (images.loaderFile in next.config.ts).
 *
 * Unsplash serves images through imgix, which resizes and converts on its
 * own CDN. So instead of Next's optimizer downloading each 2000px original
 * on our server (which timed out on slow networks), the browser requests the
 * exact width it needs straight from Unsplash, in WebP/AVIF where supported.
 * `fit=max` never upscales past the original.
 *
 * Any other src (e.g. a local /public image) is returned unchanged — add a
 * branch here if another image host is introduced.
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  if (!src.startsWith("https://images.unsplash.com/")) return src;

  const url = new URL(src);
  url.searchParams.delete("fm"); // let auto=format pick WebP/AVIF
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  return url.href;
}
