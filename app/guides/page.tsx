import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/collabs/SectionHeading";
import { StructuredData } from "@/components/seo/StructuredData";
import { formatGuideDate, GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides for travellers, creators and local businesses",
  description:
    "Guides from SeekKrr: cafés in Bir with prices and hours, how creator barter collabs work in India, and how creators get free stays.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <div className="relative min-h-screen bg-theme-beige px-4 pb-16 pt-28 sm:px-6 sm:pt-32">
      <StructuredData
        data={[
          { name: "Home", item: "/" },
          { name: "Guides", item: "/guides" },
        ]}
      />
      <div className="mx-auto w-full max-w-[860px]">
        <SectionHeading as="h1" title="Guides" intro="For travellers, creators and the places that host them." />
        <ul className="flex flex-col gap-5">
          {GUIDES.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="block rounded-[20px] border-[3px] border-black bg-white p-5 transition-shadow hover:[box-shadow:6px_6px_0_var(--color-yellow-accent)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-theme-blue sm:p-6"
              >
                <h2 className="font-jakarta text-[20px] font-extrabold text-black sm:text-[24px]">{guide.title}</h2>
                <p className="mt-2 text-[16px] leading-relaxed text-black/75">{guide.description}</p>
                <p className="mt-3 text-[14px] text-black/70">Updated {formatGuideDate(guide.updated)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
