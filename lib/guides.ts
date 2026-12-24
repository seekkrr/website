// Registry of /guides articles: feeds the index page, the sitemap and each article's
// metadata and structured data. Change `updated` only when the article really changes.

export interface Guide {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD */
  updated: string;
}

export const GUIDES = [
  {
    slug: "best-cafes-in-bir",
    title: "Best cafés in Bir Billing: prices, hours and what to expect",
    description:
      "Cafés in Bir, Himachal Pradesh, listed on SeekKrr, with the usual spend per person, opening hours and location of each one.",
    published: "2026-12-24",
    updated: "2026-12-24",
  },
  {
    slug: "creator-barter-collabs-india",
    title: "Barter collaboration in India: meaning, rules and how it works",
    description:
      "What barter collaboration means, what a café or stay should put in the brief, and how creators in India must label the post.",
    published: "2026-12-24",
    updated: "2026-12-24",
  },
  {
    slug: "free-stays-for-creators-india",
    title: "How to get a free stay in India as a content creator",
    description:
      "Three ways creators swap content or time for a stay in India, what each one asks of you, and a pitch you can copy.",
    published: "2026-12-24",
    updated: "2026-12-24",
  },
] as const satisfies readonly Guide[];

export type GuideSlug = (typeof GUIDES)[number]["slug"];

export function getGuide(slug: GuideSlug): Guide {
  return GUIDES.find((g) => g.slug === slug) as Guide;
}

export function formatGuideDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
