import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BusinessFaq, faqJsonLd } from "@/components/business/BusinessFaq";
import { StructuredData } from "@/components/seo/StructuredData";
import { siteConfig } from "@/lib/config/site";
import { formatGuideDate, getGuide, GUIDES, type GuideSlug } from "@/lib/guides";

export interface GuideFaq {
  id: string;
  q: string;
  a: string;
}

export function guideMetadata(slug: GuideSlug): Metadata {
  const guide = getGuide(slug);
  const url = `/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url: `${siteConfig.url}${url}`,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
      images: [{ url: siteConfig.assets.ogImagePath, width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
      images: [siteConfig.assets.ogImagePath],
    },
  };
}

interface GuideLayoutProps {
  slug: GuideSlug;
  /** The direct answer to the title, shown first. */
  answer: ReactNode;
  children: ReactNode;
  faq: GuideFaq[];
}

/** Article page: answer first, then the detail, FAQ and links to the other guides. */
export function GuideLayout({ slug, answer, children, faq }: GuideLayoutProps) {
  const guide = getGuide(slug);
  const url = `${siteConfig.url}/guides/${guide.slug}`;
  const organization = { "@id": `${siteConfig.url}/#organization` };

  return (
    <div className="relative min-h-screen bg-theme-beige">
      <StructuredData
        data={[
          { name: "Home", item: "/" },
          { name: "Guides", item: "/guides" },
          { name: guide.title, item: `/guides/${guide.slug}` },
        ]}
      />
      <StructuredData
        type="Article"
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.description,
          url,
          mainEntityOfPage: url,
          image: `${siteConfig.url}${siteConfig.assets.ogImagePath}`,
          datePublished: guide.published,
          dateModified: guide.updated,
          author: organization,
          publisher: organization,
        }}
      />
      {faq.length > 0 && <StructuredData type="FAQPage" data={faqJsonLd(faq)} />}

      <article className="mx-auto w-full max-w-[860px] px-4 pb-6 pt-28 sm:px-6 sm:pt-32">
        <nav aria-label="Breadcrumb" className="mb-4 font-jakarta text-[14px] font-semibold text-black/70">
          <Link href="/guides" className="underline underline-offset-4 hover:text-black">
            Guides
          </Link>
        </nav>
        <h1 className="font-jakarta text-[32px] font-extrabold leading-tight tracking-tight text-black text-balance sm:text-[44px]">
          {guide.title}
        </h1>
        <p className="mt-3 text-[14px] text-black/70">
          By the{" "}
          <Link href="/about" className="underline underline-offset-4">
            {siteConfig.name} team
          </Link>
          . Updated <time dateTime={guide.updated}>{formatGuideDate(guide.updated)}</time>.
        </p>

        <div className="mt-6 rounded-[20px] border-[3px] border-black bg-white p-5 text-[17px] leading-relaxed text-black [box-shadow:6px_6px_0_var(--color-yellow-accent)] sm:p-6 sm:text-[18px]">
          <h2 className="mb-1 font-jakarta text-[15px] font-bold">Short answer</h2>
          {answer}
        </div>

        <div className="mt-10 text-[16px] leading-relaxed text-black/80 sm:text-[17px] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-jakarta [&_h2]:text-[24px] [&_h2]:font-extrabold [&_h2]:leading-tight [&_h2]:text-black sm:[&_h2]:text-[28px] [&_h3]:mb-1 [&_h3]:mt-7 [&_h3]:font-jakarta [&_h3]:text-[19px] [&_h3]:font-bold [&_h3]:text-black [&_li]:mb-2 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </article>

      {faq.length > 0 && <BusinessFaq title="Common questions" items={faq} />}

      <nav aria-labelledby="more-guides" className="mx-auto w-full max-w-[860px] px-4 pb-16 sm:px-6">
        <h2 id="more-guides" className="mb-3 font-jakarta text-[22px] font-extrabold text-black">
          More guides
        </h2>
        <ul className="space-y-2 text-[16px]">
          {GUIDES.filter((g) => g.slug !== slug).map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="underline underline-offset-4">
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/** Table that scrolls sideways on phones instead of squeezing its columns. */
export function GuideTable({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="mb-6 overflow-x-auto rounded-[16px] border-[3px] border-black bg-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-theme-blue"
    >
      <table className="w-full min-w-[620px] border-collapse text-left text-[15px] leading-snug">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-theme-yellow font-jakarta text-black">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t-2 border-black/10 align-top">
              {row.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="px-4 py-3 font-bold text-black">
                    {cell}
                  </th>
                ) : (
                  <td key={j} className="px-4 py-3">
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
