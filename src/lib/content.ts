import { unsplash } from "@/lib/images";

/**
 * Homepage editorial content (copy and campaign imagery). This is page
 * content, not catalogue data, so it stays in code; products come from the DB.
 */

export type Collection = {
  title: string;
  subtitle: string;
  href: string;
  image: ReturnType<typeof unsplash>;
};

export const hero = {
  eyebrow: "The New Season",
  title: "Light, texture and quiet colour",
  image: unsplash("1581044777550-4cfa60707c03", "Model in a pale ruffled dress standing in a golden field"),
};

export const collections: Collection[] = [
  {
    title: "Women",
    subtitle: "Ready-to-wear",
    href: "/#new-in",
    image: unsplash("1539109136881-3be0616acf4b", "Woman in a pale blue coat in a city square"),
  },
  {
    title: "Men",
    subtitle: "Tailoring & leather",
    href: "/#ready-to-wear",
    image: unsplash("1487222477894-8943e31ef7b2", "Man in a tan leather jacket and sunglasses"),
  },
  {
    title: "Accessories",
    subtitle: "Eyewear & jewellery",
    href: "/#gifts",
    image: unsplash("1469334031218-e382a71b716b", "Woman holding round sunglasses against a yellow wall"),
  },
];

export const campaign = {
  eyebrow: "Campaign",
  title: "Dressed for the city in winter",
  body: "Sculpted outerwear, soft leather gloves and the bags that go everywhere with them.",
  image: unsplash("1483985988355-763728e1935b", "Woman in a burgundy coat carrying shopping bags"),
};

export const giftEdit = {
  eyebrow: "The Gift Edit",
  title: "Pieces to keep for a lifetime",
  body: "Fine jewellery and small leather goods, presented in our signature box with a handwritten note.",
  image: unsplash("1515562141207-7a88fb7ce338", "Pearl necklace resting in an open gift box"),
};

export const diptych = {
  eyebrow: "Menswear",
  title: "Sharp lines, easy attitude",
  href: "/#ready-to-wear",
  images: [
    unsplash("1520975954732-35dd22299614", "Man in a black leather jacket crouching on a rooftop ledge"),
    unsplash("1617137968427-85924c800a22", "Man in a blue suit walking past a glass building"),
  ],
};

export const boutique = {
  eyebrow: "Visit Us",
  title: "Our boutiques",
  body: "Book a private appointment with a client advisor, in store or by video call.",
  image: unsplash("1441984904996-e0b6ba687e04", "Boutique interior with clothing rails and pendant lights"),
};
