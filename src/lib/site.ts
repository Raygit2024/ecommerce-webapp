/**
 * Storefront-wide copy and navigation. The wordmark is a placeholder —
 * replace SITE_NAME with the real brand name.
 */
export const SITE_NAME = "Maison";

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "New In", href: "/new-arrivals" },
  { label: "Women", href: "/#collections" },
  { label: "Men", href: "/#collections" },
  { label: "Bags", href: "/#collections" },
  { label: "Shoes", href: "/#collections" },
  { label: "Accessories", href: "/#collections" },
  { label: "Gifts", href: "/#story" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Client Services",
    links: [
      { label: "Contact Us", href: "#" },
      { label: "Shipping", href: "#" },
      { label: "Returns & Exchanges", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
  {
    title: "Our Services",
    links: [
      { label: "Book an Appointment", href: "#" },
      { label: "Gift Wrapping", href: "#" },
      { label: "Repairs & Care", href: "#" },
    ],
  },
  {
    title: "The House",
    links: [
      { label: "About", href: "#" },
      { label: "Sustainability", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Use", href: "#" },
      { label: "Cookie Settings", href: "#" },
    ],
  },
];
