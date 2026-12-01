/**
 * Sample photography from Unsplash (https://unsplash.com/license).
 * These full URLs are what's stored in products.image_url. At render time
 * src/lib/image-loader.ts rewrites the query (width, quality, format) so
 * the browser gets a correctly sized copy straight from Unsplash's CDN.
 */
export const UNSPLASH_SEARCH = "?w=2000&q=80&fm=jpg";

export type Photo = { src: string; alt: string };

export function unsplash(id: string, alt: string): Photo {
  return { src: `https://images.unsplash.com/photo-${id}${UNSPLASH_SEARCH}`, alt };
}
