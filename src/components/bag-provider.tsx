"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/**
 * Minimal in-memory shopping bag so "Add to bag" and the header count work.
 * Not persisted: it resets on reload. Replace with a server-backed cart.
 */
export type BagLine = { slug: string; quantity: number };

type BagContextValue = {
  lines: BagLine[];
  count: number;
  add: (slug: string) => void;
};

const BagContext = createContext<BagContextValue | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([]);

  const add = useCallback((slug: string) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === slug);
      if (i === -1) return [...prev, { slug, quantity: 1 }];
      return prev.map((l, j) => (j === i ? { ...l, quantity: l.quantity + 1 } : l));
    });
  }, []);

  const value = useMemo(
    () => ({ lines, add, count: lines.reduce((n, l) => n + l.quantity, 0) }),
    [lines, add],
  );

  return <BagContext value={value}>{children}</BagContext>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside <BagProvider>");
  return ctx;
}
