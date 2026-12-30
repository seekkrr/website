import { MetadataRoute } from "next";
import { siteConfig, siteFeatures } from "@/lib/config/site";
import { getPublicBusinessSlugs } from "@/lib/collabs";
import { GUIDES } from "@/lib/guides";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  // No lastModified on static routes: stamping them all "now" is false, and engines
  // learn to ignore it. Guides and places carry real dates.

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/company`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/creators`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // /stories stays out until it has stories: it's a "coming soon" page.
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/data-deletion`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/business`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // /business/pricing redirects to /business while plans are hidden.
    ...(siteFeatures.plans
      ? [
          {
            url: `${baseUrl}/business/pricing`,
            changeFrequency: "monthly" as const,
            priority: 0.8,
          },
        ]
      : []),
    {
      url: `${baseUrl}/business/apply`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/places`,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/creator-terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/business-terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Public business pages; getPublicBusinessSlugs() returns [] if the API is down,
  // so the sitemap (and the build) never fail on it.
  const slugs = await getPublicBusinessSlugs();
  const placeRoutes: MetadataRoute.Sitemap = slugs.map(({ slug, updated_at }) => ({
    url: `${baseUrl}/places/${encodeURIComponent(slug)}`,
    ...(updated_at ? { lastModified: updated_at } : {}),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const guideRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/guides`, changeFrequency: "monthly", priority: 0.8 },
    ...GUIDES.map((g) => ({
      url: `${baseUrl}/guides/${g.slug}`,
      lastModified: g.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  return [...staticRoutes, ...guideRoutes, ...placeRoutes];
}
