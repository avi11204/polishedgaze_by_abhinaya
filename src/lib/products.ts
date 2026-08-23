export type ProductCategory = "Starter" | "Bridal" | "Pro";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  tag: string;
  shortDescription: string;
  description: string;
  includes: string[];
  accent: "gold" | "rose" | "sage";
}

export const products: Product[] = [
  {
    id: "starter-vanity-kit",
    slug: "starter-vanity-kit",
    name: "Starter Vanity Kit",
    category: "Starter",
    price: 799,
    tag: "Bestseller",
    shortDescription: "A thoughtful starter kit for discovering your nail-art ritual.",
    description: "Everything you need to begin creating polished, intentional looks at home.",
    includes: ["Nail preparation essentials", "Curated colour selection", "Care accessories", "Beginner-friendly guide"],
    accent: "gold",
  },
  {
    id: "bridal-gift-kit",
    slug: "bridal-gift-kit",
    name: "Bridal Gift Kit",
    category: "Bridal",
    price: 1299,
    tag: "For her",
    shortDescription: "A beautiful gifting choice for brides and wedding-season nail lovers.",
    description: "A curated vanity experience designed around celebration, self-care and bridal preparation.",
    includes: ["Bridal care essentials", "Elegant accessories", "Gift-ready presentation", "Personalised WhatsApp guidance"],
    accent: "rose",
  },
  {
    id: "full-artist-kit",
    slug: "full-artist-kit",
    name: "Full Artist Kit",
    category: "Pro",
    price: 2199,
    tag: "Pro",
    shortDescription: "A fuller kit for creators who want to explore detailed nail art.",
    description: "A practical collection for experimenting with more detailed designs and embellishments.",
    includes: ["Artist tools", "Detailing accessories", "Embellishment selection", "Creative reference guide"],
    accent: "sage",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}