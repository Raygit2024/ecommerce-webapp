import type { Metadata } from "next";
import Link from "next/link";

import { ProductGrid } from "@/components/product-grid";
import { getNewArrivals } from "@/lib/products";

/** How many of the newest products the page lists. */
const NEW_ARRIVALS_LIMIT = 24;

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "The latest ready-to-wear, bags, shoes and accessories, newest first.",
};

export default async function NewArrivalsPage() {
  const products = await getNewArrivals(NEW_ARRIVALS_LIMIT);

  return (
    <main className="flex-1">
      <section className="pt-6 pb-16 md:pt-10 md:pb-24">
        <nav aria-label="Breadcrumb" className="gutter">
          <ol className="flex items-center gap-2 eyebrow text-muted">
            <li><Link href="/" className="hover:text-ink">Home</Link></li>
            <li aria-hidden>/</li>
            <li aria-current="page">New Arrivals</li>
          </ol>
        </nav>

        <header className="gutter mt-10 mb-10 flex flex-col items-center text-center md:mt-14 md:mb-14">
          <p className="eyebrow text-muted">Just Arrived</p>
          <h1 className="mt-3 text-3xl display md:text-5xl">New In</h1>
          <p className="mt-5 max-w-md text-muted">
            The latest pieces from the house, newest first.
          </p>
          {products.length > 0 && (
            <p className="mt-6 eyebrow text-muted">
              {products.length} {products.length === 1 ? "piece" : "pieces"}
            </p>
          )}
        </header>

        {products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="gutter flex flex-col items-center border-y border-line py-20 text-center">
            <p className="text-muted">New pieces are on their way. Please check back soon.</p>
            <Link href="/" className="btn btn-secondary mt-8 w-full sm:w-auto">Continue Shopping</Link>
          </div>
        )}
      </section>
    </main>
  );
}
