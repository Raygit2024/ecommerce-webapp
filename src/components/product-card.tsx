import Image from "next/image";
import Link from "next/link";

import { HeartIcon } from "@/components/icons";
import { type Product, formatPrice, productHref, stockStatus } from "@/lib/catalog";

/** Default `sizes` for the 2 / 3 / 4 column product grid. */
const GRID_SIZES = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw";

/**
 * Product tile: 4:5 image on a warm-grey backdrop, quiet badge top-left,
 * wishlist top-right, category / name / price beneath. The whole tile links
 * to the product page; the image zooms slowly on hover. Designed to sit in
 * a hairline grid (gap-px).
 */
export function ProductCard({
  product,
  sizes = GRID_SIZES,
}: {
  product: Product;
  sizes?: string;
}) {
  const soldOut = stockStatus(product.stockQuantity) === "out_of_stock";
  const badge = soldOut ? "Sold Out" : product.badge;

  return (
    <article className="group relative h-full bg-paper">
      <Link href={productHref(product)} className="block">
        <div className="relative aspect-4/5 overflow-hidden bg-surface">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            fill
            sizes={sizes}
            className={`object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.04] ${soldOut ? "opacity-70" : ""}`}
          />
          {badge && (
            <span className="absolute top-3 left-3 bg-paper/90 px-2 py-1 eyebrow md:top-4 md:left-4">
              {badge}
            </span>
          )}
        </div>

        <div className="px-3 pt-3 pb-8 md:px-4 md:pt-4 md:pb-10">
          <p className="eyebrow text-muted">{product.category.name}</p>
          <h3 className="mt-1.5 text-[0.8125rem] leading-snug">{product.name}</h3>
          <p className="mt-1 text-[0.8125rem] text-muted">{formatPrice(product.priceCents)}</p>
        </div>
      </Link>

      {/* Outside the link: interactive elements must not nest. */}
      <button
        type="button"
        aria-label={`Save ${product.name} to wishlist`}
        className="absolute top-1.5 right-1.5 inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-paper/80 md:top-2.5 md:right-2.5"
      >
        <HeartIcon width={18} height={18} />
      </button>
    </article>
  );
}
