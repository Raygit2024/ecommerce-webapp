"use client";

import { useState } from "react";

import { useBag } from "@/components/bag-provider";
import { HeartIcon } from "@/components/icons";
import { StockIndicator } from "@/components/stock-indicator";
import { stockStatus } from "@/lib/catalog";

/**
 * Stock state and bag / wishlist actions for the product page.
 * The bag never holds more of a product than is in stock.
 */
export function PurchasePanel({
  slug,
  name,
  quantity,
}: {
  slug: string;
  name: string;
  quantity: number;
}) {
  const { add, lines } = useBag();
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);

  const status = stockStatus(quantity);
  const soldOut = status === "out_of_stock";
  const inBag = lines.find((l) => l.slug === slug)?.quantity ?? 0;
  const atLimit = !soldOut && inBag >= quantity;

  function addToBag() {
    if (atLimit) return;
    add(slug);
    setAdded(true);
  }

  return (
    <div>
      <StockIndicator status={status} quantity={quantity} />

      <div className="mt-8 flex flex-col gap-3">
        <button
          type="button"
          onClick={addToBag}
          disabled={soldOut}
          aria-disabled={atLimit || undefined}
          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:bg-muted aria-disabled:cursor-not-allowed aria-disabled:bg-muted"
        >
          {soldOut ? "Sold Out" : "Add to Bag"}
        </button>
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
          className="btn btn-secondary w-full"
        >
          <HeartIcon width={16} height={16} fill={saved ? "currentColor" : "none"} />
          {saved ? "Saved to Wishlist" : "Add to Wishlist"}
        </button>
      </div>

      <p aria-live="polite" className="mt-4 min-h-5 text-[0.8125rem]">
        {added && (
          <>
            {name} has been added to your bag.
            {atLimit && " That's all we have in stock."}
          </>
        )}
        {!added && atLimit && "Your bag already holds all the pieces we have in stock."}
        {soldOut && "This piece is currently unavailable. Contact a client advisor to be notified when it returns."}
      </p>
    </div>
  );
}
