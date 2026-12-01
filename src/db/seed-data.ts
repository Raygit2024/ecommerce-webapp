import { unsplash } from "../lib/images";

/**
 * Sample catalogue loaded by `npm run db:seed`. Order matters: products are
 * inserted in this order, and "New In" shows the earliest-inserted first
 * among rows created together. Photos are Unsplash images chosen to show no
 * third-party logos; they go through unsplash() so src/lib/image-loader.ts
 * can resize them on Unsplash's CDN.
 */

export const seedCategories = [
  { slug: "bags", name: "Bags" },
  { slug: "shoes", name: "Shoes" },
  { slug: "eyewear", name: "Eyewear" },
  { slug: "watches", name: "Watches" },
  { slug: "women", name: "Women" },
  { slug: "men", name: "Men" },
  { slug: "jewellery", name: "Jewellery" },
].map((c, i) => ({ ...c, sortOrder: i }));

type CategorySlug = (typeof seedCategories)[number]["slug"];

type SeedProduct = {
  slug: string;
  category: CategorySlug;
  name: string;
  price: number; // whole USD, converted to cents on insert
  color: string;
  badge?: string;
  photo: [id: string, alt: string];
  detailFocus: string;
  stock: number;
  description: string;
  details: string[];
};

const items: SeedProduct[] = [
  // Bags
  {
    slug: "top-handle-bag", category: "bags", name: "Lacquered top handle bag", price: 2850, color: "Scarlet", badge: "New",
    photo: ["1584917865442-de89df76afd3", "Red leather top handle bag"], detailFocus: "50% 50%", stock: 6,
    description: "A structured top handle bag in high-shine leather, finished with a polished metal turn-lock. Compact enough for evening, roomy enough for the day.",
    details: ["Lacquered calf leather", "Polished palladium-tone hardware", "Detachable shoulder strap", "W 24 × H 18 × D 10 cm", "Made in Italy"],
  },
  {
    slug: "woven-basket-bag", category: "bags", name: "Woven leather basket bag", price: 2100, color: "Tangerine",
    photo: ["1590874103328-eac38a683ce7", "Orange woven basket bag with leather flap"], detailFocus: "50% 70%", stock: 2,
    description: "Hand-woven leather strips form a softly rounded basket, closed with a smooth leather flap and a single strap buckle.",
    details: ["Hand-woven nappa leather", "Smooth leather flap with buckle", "Cotton twill lining", "W 28 × H 22 × D 14 cm"],
  },
  {
    slug: "chain-shoulder-bag", category: "bags", name: "Chevron chain shoulder bag", price: 1690, color: "Blush", badge: "Exclusive",
    photo: ["1566150905458-1bf1fc113f0d", "Pink shoulder bag with chain strap"], detailFocus: "45% 45%", stock: 0,
    description: "A slim flap bag inlaid with a tonal chevron, carried on a fine sliding chain that wears on the shoulder or across the body.",
    details: ["Smooth calf leather with leather inlay", "Sliding chain strap", "Magnetic flap closure", "W 22 × H 14 × D 5 cm"],
  },
  // Shoes
  {
    slug: "printed-stiletto", category: "shoes", name: "Floral print stiletto pump", price: 890, color: "Cobalt floral",
    photo: ["1543163521-1bf539c55dd2", "Pair of floral print stiletto pumps"], detailFocus: "40% 70%", stock: 7,
    description: "A pointed pump in printed satin, set on a slender 105 mm heel. The floral print is engineered so no two pairs are quite alike.",
    details: ["Printed silk satin upper", "Leather lining and sole", "105 mm heel", "Fits true to size"],
  },
  {
    slug: "suede-brogue", category: "shoes", name: "Suede wingtip brogue", price: 960, color: "Jade", badge: "New",
    photo: ["1560343090-f0409e92791a", "Green suede brogue on a pink plinth"], detailFocus: "60% 65%", stock: 15,
    description: "A classic wingtip reworked in brushed suede with traditional broguing and a light, flexible leather sole.",
    details: ["Brushed calf suede", "Goodyear-welted leather sole", "Leather lining", "Fits true to size"],
  },
  {
    slug: "leather-derby", category: "shoes", name: "Polished leather derby", price: 1050, color: "Cognac",
    photo: ["1614252235316-8c857d38b5f4", "Close-up of brown leather lace-up shoes"], detailFocus: "30% 35%", stock: 3,
    description: "Hand-burnished calf leather gives this open-laced derby its deep, uneven patina. Built on a rounded last for all-day comfort.",
    details: ["Hand-burnished calf leather", "Waxed cotton laces", "Rubber-inset leather sole", "Fits half a size large"],
  },
  // Accessories
  {
    slug: "round-sunglasses", category: "eyewear", name: "Round metal sunglasses", price: 495, color: "Gold / green",
    photo: ["1511499767150-a48a237f0083", "Gold round frame sunglasses with green lenses"], detailFocus: "35% 45%", stock: 12,
    description: "Fine round frames in brushed metal, fitted with mineral glass lenses for crisp, true-to-colour vision.",
    details: ["Gold-tone metal frame", "Green mineral glass lenses, 100% UV protection", "Adjustable nose pads", "Leather case included"],
  },
  {
    slug: "leather-strap-watch", category: "watches", name: "Minimal leather strap watch", price: 1400, color: "Steel / tan",
    photo: ["1524592094714-0f0654e20314", "Hand holding a minimal watch with a brown strap"], detailFocus: "60% 40%", stock: 3,
    description: "A quietly proportioned 38 mm watch with a domed crystal, slim baton hands and a soft vegetable-tanned strap.",
    details: ["38 mm brushed steel case", "Swiss quartz movement", "Domed sapphire crystal", "Water resistant to 50 m"],
  },
  // Ready-to-wear
  {
    slug: "belted-trench", category: "women", name: "Belted wool trench coat", price: 3200, color: "Camel", badge: "New",
    photo: ["1539533018447-63fcce2678e3", "Woman in a camel belted trench coat on stone steps"], detailFocus: "50% 45%", stock: 7,
    description: "A double-faced wool trench with a relaxed shoulder and a wide self-tie belt, cut long to move easily over tailoring.",
    details: ["Double-faced virgin wool", "Unlined for a soft drape", "Self-tie belt and storm flap", "Dry clean only"],
  },
  {
    slug: "leather-biker", category: "men", name: "Leather biker jacket", price: 3900, color: "Black",
    photo: ["1551028719-00167b16eac5", "Black leather biker jacket on a hanger"], detailFocus: "50% 45%", stock: 10,
    description: "Supple lambskin cut to a close, cropped fit, with an asymmetric zip, notched lapels and a buckled waist.",
    details: ["Lambskin leather", "Asymmetric front zip", "Cupro lining", "Specialist leather clean"],
  },
  {
    slug: "fringed-poncho", category: "women", name: "Fringed knit poncho", price: 1150, color: "Ivory",
    photo: ["1434389677669-e08b4cac3105", "Cream fringed knit poncho on a hanger"], detailFocus: "50% 80%", stock: 5,
    description: "An open, hand-finished knit falls into a soft V at front and back, edged with a long fringe. One size, layered over anything.",
    details: ["Cotton and cashmere blend", "Hand-knotted fringe", "One size", "Hand wash cold"],
  },
  {
    slug: "silk-bomber", category: "men", name: "Silk bomber jacket", price: 2400, color: "Rust",
    photo: ["1591047139829-d91aecb6caea", "Rust coloured bomber jacket held on a hanger"], detailFocus: "50% 30%", stock: 4,
    description: "A lightweight bomber in washed silk twill, with ribbed trims and a utility sleeve pocket.",
    details: ["Washed silk twill", "Ribbed collar, cuffs and hem", "Zipped sleeve pocket", "Dry clean only"],
  },
  {
    slug: "tailored-jogger", category: "women", name: "Tailored crepe jogger", price: 990, color: "Rose",
    photo: ["1594633312681-425c7b97ccd1", "Pink crepe trousers with cuffed ankles"], detailFocus: "45% 85%", stock: 10,
    description: "Fluid crepe trousers with a pressed crease, patch pockets and elasticated cuffs — tailoring with the ease of a jogger.",
    details: ["Triacetate crepe", "Elasticated waist and cuffs", "Front patch pockets", "Dry clean only"],
  },
  {
    slug: "navy-suit", category: "men", name: "Navy wool two-piece suit", price: 4100, color: "Navy",
    photo: ["1507679799987-c73779587ccf", "Man buttoning a navy wool suit jacket"], detailFocus: "50% 60%", stock: 8,
    description: "A single-breasted suit in fine Super 120s wool, softly structured through the shoulder with a slim, straight trouser.",
    details: ["Super 120s virgin wool", "Half-canvassed jacket", "Flat-front trousers, unfinished hem", "Italian sizing"],
  },
  // Jewellery
  {
    slug: "sapphire-drop-earrings", category: "jewellery", name: "Sapphire drop earrings", price: 2450, color: "Silver / blue",
    photo: ["1535632066927-ab7c9ab60908", "Pair of blue stone drop earrings on a green leaf"], detailFocus: "40% 60%", stock: 1,
    description: "Oval blue stones framed in a halo of pavé crystals, suspended from a fine drop for gentle movement.",
    details: ["Sterling silver", "Lab-grown sapphire and pavé crystals", "Post and butterfly fastening", "Presented in a signature box"],
  },
  {
    slug: "crescent-pendant", category: "jewellery", name: "Crescent pendant necklace", price: 780, color: "Gold",
    photo: ["1599643478518-a784e5dc4c8f", "Gold necklaces with crescent and gem pendants"], detailFocus: "50% 80%", stock: 8,
    description: "A hand-finished crescent pendant set with tiny stones, on an adjustable trace chain that layers easily.",
    details: ["18k gold-plated sterling silver", "Adjustable 40–45 cm chain", "Lobster clasp", "Presented in a signature box"],
  },
];

/** Products shaped for insert, minus categoryId (resolved from the slug at seed time). */
export const seedProducts = items.map(({ category, price, photo, stock, ...rest }) => {
  const image = unsplash(photo[0], photo[1]);
  return {
    ...rest,
    categorySlug: category,
    priceCents: price * 100,
    imageUrl: image.src,
    imageAlt: image.alt,
    stockQuantity: stock,
    badge: rest.badge ?? null,
  };
});
