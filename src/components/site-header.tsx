"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { useBag } from "@/components/bag-provider";
import {
  BagIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "@/components/icons";
import { SITE_NAME, primaryNav } from "@/lib/site";

const iconButton =
  "size-10 items-center justify-center transition-opacity hover:opacity-60";

/**
 * Sticky three-zone header: menu + search left, centred wordmark,
 * account / wishlist / bag right. Navigation lives in a left drawer
 * at every breakpoint so the bar stays uncluttered.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { count } = useBag();

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* Must stay one line (2rem tall): the hero height subtracts it. */}
      <div className="gutter truncate bg-ink py-2 text-center text-paper eyebrow">
        Complimentary shipping<span className="hidden sm:inline"> and returns on every order</span>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="gutter grid h-14 grid-cols-[1fr_auto_1fr] items-center md:h-18">
          <div className="-ml-2.5 flex items-center gap-1">
            <button
              type="button"
              className={`${iconButton} inline-flex md:w-auto md:gap-2 md:px-2.5`}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
              <span className="hidden eyebrow md:inline">Menu</span>
            </button>
            <button type="button" className={`${iconButton} hidden md:inline-flex`} aria-label="Search">
              <SearchIcon />
            </button>
          </div>

          <Link
            href="/"
            className="text-lg font-medium uppercase tracking-[0.32em] md:text-2xl"
          >
            {SITE_NAME}
          </Link>

          <div className="-mr-2.5 flex items-center justify-end gap-1">
            <button type="button" className={`${iconButton} inline-flex md:hidden`} aria-label="Search">
              <SearchIcon />
            </button>
            <button type="button" className={`${iconButton} hidden md:inline-flex`} aria-label="Account">
              <UserIcon />
            </button>
            <button type="button" className={`${iconButton} hidden md:inline-flex`} aria-label="Wishlist">
              <HeartIcon />
            </button>
            <button type="button" className={`${iconButton} relative inline-flex`} aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}>
              <BagIcon />
              <span className="absolute right-1 bottom-1.5 text-[0.625rem] leading-none font-medium">
                {count}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Drawer */}
      <div
        className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <nav
          id="site-menu"
          aria-label="Main"
          inert={!open}
          className={`absolute inset-y-0 left-0 flex w-full flex-col bg-paper transition-transform duration-500 ease-luxe sm:w-105 ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="gutter flex h-14 items-center border-b border-line md:h-18">
            <button
              type="button"
              className={`${iconButton} inline-flex -ml-2.5 md:w-auto md:gap-2 md:px-2.5`}
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <CloseIcon />
              <span className="hidden eyebrow md:inline">Close</span>
            </button>
          </div>

          <ul className="gutter flex-1 overflow-y-auto py-8">
            {primaryNav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-xl font-light tracking-tight transition-opacity hover:opacity-60 md:text-2xl"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="gutter space-y-3 border-t border-line py-6 text-muted">
            <Link href="#" className="flex items-center gap-3 hover:text-ink">
              <UserIcon width={16} height={16} /> Sign in
            </Link>
            <Link href="#" className="flex items-center gap-3 hover:text-ink">
              <HeartIcon width={16} height={16} /> Wishlist
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
