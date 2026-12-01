import Link from "next/link";

import { SITE_NAME, footerNav } from "@/lib/site";

/**
 * Footer: link columns on desktop, collapsible accordions on phones
 * (native <details>, no JS), oversized wordmark sign-off.
 */
export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-paper">
      {/* Phone: accordions */}
      <div className="gutter md:hidden">
        {footerNav.map((col) => (
          <details key={col.title} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between py-5 eyebrow [&::-webkit-details-marker]:hidden">
              {col.title}
              <span aria-hidden className="text-base font-light transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <ul className="space-y-3 pb-6 text-muted">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-ink">{l.label}</Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>

      {/* Tablet and up: columns */}
      <div className="gutter hidden grid-cols-4 gap-10 py-16 md:grid">
        {footerNav.map((col) => (
          <div key={col.title}>
            <h2 className="mb-6 eyebrow">{col.title}</h2>
            <ul className="space-y-3 text-muted">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-ink">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="gutter flex flex-col items-center gap-6 border-t border-line py-10 text-center md:py-14">
        <p className="text-4xl font-medium uppercase tracking-[0.32em] md:text-7xl">
          {SITE_NAME}
        </p>
        <p className="text-xs text-muted">© {SITE_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
}
