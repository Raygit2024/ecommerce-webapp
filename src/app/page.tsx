import Image from "next/image";
import Link from "next/link";

import { ProductCard } from "@/components/product-card";
import { ProductRail, RAIL_SIZES, RailItem } from "@/components/product-rail";
import { formatPrice, productHref } from "@/lib/catalog";
import { boutique, campaign, collections, diptych, giftEdit, hero } from "@/lib/content";
import { getNewArrivals, getProductsInCategories } from "@/lib/products";

/** Bottom-weighted scrim so overlaid text stays legible on any photo. */
const scrim = "absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent";

export default async function Home() {
  const [newArrivals, readyToWear, giftProducts] = await Promise.all([
    getNewArrivals(8),
    getProductsInCategories(["women", "men"]),
    getProductsInCategories(["jewellery"], 2),
  ]);

  return (
    <main className="flex-1">
      {/* 1. Hero: full-bleed photo, headline anchored bottom-centre */}
      <section className="relative flex h-[calc(100svh-5.5rem)] min-h-[560px] items-end justify-center overflow-hidden bg-ink text-paper md:h-[calc(100svh-6.5rem)]">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[50%_30%]"
        />
        <div className={scrim} />
        <div className="gutter relative flex w-full flex-col items-center pb-14 text-center md:pb-20">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-4xl uppercase display md:text-6xl xl:text-7xl">
            {hero.title}
          </h1>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="#new-in" className="btn btn-inverse">Shop Women</Link>
            <Link href="#ready-to-wear" className="btn btn-inverse">Shop Men</Link>
          </div>
        </div>
      </section>

      {/* 2. Featured collections: edge-to-edge tiles, hairline separators */}
      <section id="collections" aria-label="Featured collections" className="grid scroll-mt-20 grid-cols-1 gap-px bg-line md:grid-cols-3">
        {collections.map((c) => (
          <Link key={c.title} href={c.href} className="group relative block aspect-4/5 overflow-hidden bg-surface text-paper md:aspect-3/4">
            <Image
              src={c.image.src}
              alt={c.image.alt}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition-transform duration-1000 ease-luxe group-hover:scale-[1.03]"
            />
            <div className={scrim} />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 pb-8 text-center md:pb-10">
              <p className="eyebrow opacity-90">{c.subtitle}</p>
              <h2 className="text-3xl uppercase display">{c.title}</h2>
              <span className="mt-1 eyebrow link-underline">Discover</span>
            </div>
          </Link>
        ))}
      </section>

      {/* 3. New arrivals: product grid */}
      <section id="new-in" className="section-y scroll-mt-20">
        <header className="gutter mb-10 flex flex-col items-center text-center md:mb-14">
          <p className="eyebrow text-muted">Just Arrived</p>
          <h2 className="mt-3 text-3xl display md:text-5xl">New In</h2>
        </header>

        <div className="grid grid-cols-2 gap-px border-y border-line bg-line md:grid-cols-3 xl:grid-cols-4">
          {newArrivals.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>

        <div className="gutter mt-12 flex justify-center">
          <Link href="#new-in" className="btn btn-secondary w-full sm:w-auto">View All New In</Link>
        </div>
      </section>

      {/* 4. Campaign: phones stack photo over a dark copy panel; from tablet up
          the copy overlays the photo bottom-left behind a side scrim. */}
      <section className="relative overflow-hidden bg-ink text-paper md:flex md:min-h-[85svh] md:items-end">
        <div className="relative aspect-4/5 md:absolute md:inset-0 md:aspect-auto">
          <Image
            src={campaign.image.src}
            alt={campaign.image.alt}
            fill
            sizes="100vw"
            className="object-cover object-[60%_25%] md:object-[80%_25%]"
          />
          <div className="absolute inset-0 hidden bg-linear-to-r from-black/80 via-black/45 via-40% to-transparent to-65% md:block" />
        </div>
        <div className="gutter relative w-full py-12 md:pt-0 md:pb-20">
          <div className="max-w-md">
            <p className="eyebrow">{campaign.eyebrow}</p>
            <h2 className="mt-4 text-4xl display md:text-5xl">{campaign.title}</h2>
            <p className="mt-5 max-w-md text-paper/85">{campaign.body}</p>
            <Link href="#ready-to-wear" className="btn btn-inverse mt-8 w-full sm:w-auto">
              Discover the Campaign
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Ready-to-wear: swipeable product rail */}
      <section id="ready-to-wear" className="section-y scroll-mt-20">
        <ProductRail eyebrow="Ready-to-Wear" title="Wardrobe essentials">
          {readyToWear.map((p) => (
            <RailItem key={p.slug}>
              <ProductCard product={p} sizes={RAIL_SIZES} />
            </RailItem>
          ))}
        </ProductRail>
      </section>

      {/* 6. Gift edit: split editorial with shoppable products */}
      <section id="gifts" className="grid scroll-mt-20 grid-cols-1 bg-surface md:grid-cols-2">
        <div className="relative aspect-4/5 md:aspect-auto md:min-h-[760px]">
          <Image
            src={giftEdit.image.src}
            alt={giftEdit.image.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="gutter section-y flex flex-col items-center justify-center text-center">
          <p className="eyebrow text-muted">{giftEdit.eyebrow}</p>
          <h2 className="mt-4 max-w-md text-3xl display md:text-5xl">{giftEdit.title}</h2>
          <p className="mt-6 max-w-sm text-muted">{giftEdit.body}</p>

          <ul className="mt-10 grid w-full max-w-sm grid-cols-2 gap-3 text-left md:gap-4">
            {giftProducts.map((p) => (
              <li key={p.slug}>
                <Link href={productHref(p)} className="group block">
                  <div className="relative aspect-square overflow-hidden bg-paper">
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes="(min-width: 768px) 180px, 45vw"
                      className="object-cover transition-transform duration-700 ease-luxe group-hover:scale-[1.05]"
                    />
                  </div>
                  <p className="mt-2 text-xs leading-snug">{p.name}</p>
                  <p className="text-xs text-muted">{formatPrice(p.priceCents)}</p>
                </Link>
              </li>
            ))}
          </ul>

          <Link href="#gifts" className="btn btn-primary mt-10 w-full sm:w-auto">Shop Gifts</Link>
        </div>
      </section>

      {/* 7. Menswear diptych: two portraits, one shared caption */}
      <section className="section-y">
        <div className="grid grid-cols-2 gap-px bg-line">
          {diptych.images.map((img) => (
            <div key={img.src} className="relative aspect-3/4 overflow-hidden bg-surface">
              <Image src={img.src} alt={img.alt} fill sizes="50vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="gutter mt-10 flex flex-col items-center text-center md:mt-14">
          <p className="eyebrow text-muted">{diptych.eyebrow}</p>
          <h2 className="mt-3 text-3xl display md:text-5xl">{diptych.title}</h2>
          <Link href={diptych.href} className="mt-6 eyebrow link-underline">Shop Menswear</Link>
        </div>
      </section>

      {/* 8. Boutique + services */}
      <section className="border-t border-line">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="gutter section-y order-2 flex flex-col justify-center md:order-1 md:pr-16 xl:pr-24">
            <p className="eyebrow text-muted">{boutique.eyebrow}</p>
            <h2 className="mt-4 text-3xl display md:text-5xl">{boutique.title}</h2>
            <p className="mt-6 max-w-sm text-muted">{boutique.body}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="#" className="btn btn-primary">Book an Appointment</Link>
              <Link href="#" className="btn btn-secondary">Find a Boutique</Link>
            </div>
          </div>
          <div className="relative order-1 aspect-4/3 md:order-2 md:aspect-auto md:min-h-[600px]">
            <Image src={boutique.image.src} alt={boutique.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>

        <ul className="gutter grid grid-cols-1 gap-10 border-t border-line py-14 text-center sm:grid-cols-3 md:py-20">
          {[
            ["Complimentary Shipping", "Free express delivery and returns on every order."],
            ["Signature Packaging", "Every order arrives gift-wrapped in our signature box."],
            ["Client Advisors", "Personal styling advice by phone, chat or video."],
          ].map(([title, body]) => (
            <li key={title} className="mx-auto max-w-xs">
              <h3 className="eyebrow">{title}</h3>
              <p className="mt-3 text-muted">{body}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
