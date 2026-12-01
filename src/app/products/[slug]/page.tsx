import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { ProductRail, RAIL_SIZES, RailItem } from "@/components/product-rail";
import { PurchasePanel } from "@/components/purchase-panel";
import { formatPrice } from "@/lib/catalog";
import { getAllProductSlugs, getProductBySlug, getRelatedProducts } from "@/lib/products";

/**
 * Every product in the database at build time is prerendered (queries are
 * cached with "use cache", see src/lib/products.ts). `ensureStatic =
 * "navigation"` makes Next render a slug that wasn't prerendered completely
 * before responding (instead of streaming a fallback shell), so notFound()
 * still sends a real 404 status. (`dynamicParams` is unavailable with Cache
 * Components.)
 */
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [{ url: product.image.src, alt: product.image.alt }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.slug, product.category.slug);

  return (
    <main className="flex-1">
      <div className="md:grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <ProductGallery
          slides={[
            product.image,
            ...(product.detailFocus
              ? [{ ...product.image, alt: `Detail: ${product.image.alt}`, zoomFocus: product.detailFocus }]
              : []),
          ]}
        />

        <div className="gutter pt-6 pb-16 md:border-l md:border-line md:pt-10 xl:px-16">
          <div className="md:sticky md:top-26">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 eyebrow text-muted">
                <li><Link href="/" className="hover:text-ink">Home</Link></li>
                <li aria-hidden>/</li>
                <li>{product.category.name}</li>
              </ol>
            </nav>

            {product.badge && <p className="mt-6 eyebrow">{product.badge}</p>}
            <h1 className={`${product.badge ? "mt-2" : "mt-6"} text-2xl display md:text-3xl xl:text-4xl`}>
              {product.name}
            </h1>
            <p className="mt-3 text-base">{formatPrice(product.priceCents)}</p>
            {product.color && (
              <p className="mt-1 text-[0.8125rem] text-muted">Colour: {product.color}</p>
            )}

            <div className="mt-8 border-t border-line pt-6">
              <PurchasePanel slug={product.slug} name={product.name} quantity={product.stockQuantity} />
            </div>

            <ul className="mt-6 space-y-2 border-t border-line pt-6 text-[0.8125rem] text-muted">
              <li>Complimentary express shipping and returns</li>
              <li>Presented in our signature packaging</li>
              <li>Need advice? <a href="#" className="text-ink link-underline">Contact a client advisor</a></li>
            </ul>

            <div className="mt-8 border-t border-line">
              <Accordion title="Description" open>
                <p>{product.description}</p>
              </Accordion>
              <Accordion title="Details & Care" id="details">
                <ul className="list-disc space-y-1.5 pl-4">
                  {product.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </Accordion>
              <Accordion title="Delivery & Returns">
                <p>
                  Express delivery in 1–3 business days. Returns and exchanges are
                  complimentary within 30 days of delivery.
                </p>
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      <section aria-label="Related products" className="section-y border-t border-line">
        <ProductRail eyebrow="Discover" title="You may also like">
          {related.map((p) => (
            <RailItem key={p.slug}>
              <ProductCard product={p} sizes={RAIL_SIZES} />
            </RailItem>
          ))}
        </ProductRail>
      </section>
    </main>
  );
}

/** Native <details> accordion: no JS, keyboard accessible. */
function Accordion({
  title,
  id,
  open,
  children,
}: {
  title: string;
  id?: string;
  open?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details id={id} open={open} className="group scroll-mt-28 border-b border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 eyebrow [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="text-base font-light transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="pb-6 text-[0.8125rem] leading-relaxed text-muted">{children}</div>
    </details>
  );
}
