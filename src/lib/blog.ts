import type { ComponentType } from "react";

export interface BlogPostMeta {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  date: string;
  featured?: boolean;
  accent: "rose" | "sage" | "gold";
  Component: ComponentType;
}

import NotANailPerson from "../content/blog/not-a-nail-person.mdx";
import FirstAppointment from "../content/blog/first-appointment.mdx";
import VanityKit from "../content/blog/what-is-in-vanity-kit.mdx";

export const blogPosts: BlogPostMeta[] = [
  {
    slug: "not-a-nail-person",
    title: "Not a nail person? Here's why you might want to be",
    category: "For the uninitiated",
    excerpt: "You don't have to be obsessed with nail art to enjoy a little intentional self-expression.",
    readTime: "5 min read",
    date: "August 12, 2026",
    featured: true,
    accent: "rose",
    Component: NotANailPerson,
  },
  {
    slug: "first-appointment",
    title: "Your first nail appointment — what to expect",
    category: "Beginner guide",
    excerpt: "A calm, practical guide to your first appointment, from choosing a design to aftercare.",
    readTime: "4 min read",
    date: "August 8, 2026",
    accent: "sage",
    Component: FirstAppointment,
  },
  {
    slug: "what-is-in-vanity-kit",
    title: "What's inside the Polished Gaze vanity kit",
    category: "Product how-to",
    excerpt: "A closer look at the thoughtful essentials inside our curated vanity kits.",
    readTime: "3 min read",
    date: "August 2, 2026",
    accent: "gold",
    Component: VanityKit,
  },
];

export function getBlogPost(slug: string): BlogPostMeta | undefined {
  return blogPosts.find((post) => post.slug === slug);
}