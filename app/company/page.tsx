import type { Metadata } from "next";
import Link from "next/link";
import { BusinessFaq, faqJsonLd } from "@/components/business/BusinessFaq";
import { StructuredData } from "@/components/seo/StructuredData";
import { siteConfig } from "@/lib/config/site";

// Company facts for investors, press and partners. Keep it factual: a private company in
// India can't advertise a fundraise to the public (Companies Act 2013, section 42), so
// never add that we are raising, how much, a valuation or an invitation to invest.

const TITLE = "Company profile for investors, press and partners";
const DESCRIPTION = `${siteConfig.name} company profile: a barter collab marketplace for travel creators and local businesses, founded by four IIT Mandi graduates. What it does, stage and contact.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/company" },
  openGraph: {
    title: `${siteConfig.name}: ${TITLE}`,
    description: DESCRIPTION,
    url: `${siteConfig.url}/company`,
    images: [{ url: siteConfig.assets.ogImagePath, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name}: ${TITLE}`,
    description: DESCRIPTION,
    images: [siteConfig.assets.ogImagePath],
  },
};

const FOUNDERS = new Intl.ListFormat("en-GB").format(siteConfig.founders.map((f) => f.name));

const LINK = "underline underline-offset-4";

const FACTS: { label: string; value: React.ReactNode }[] = [
  { label: "Product", value: siteConfig.name },
  { label: "Legal entity", value: siteConfig.company },
  { label: "Category", value: "Creator economy, travel tech, local business marketing" },
  { label: "Model", value: "Two-sided marketplace for barter collabs" },
  { label: "Stage", value: "Pilot in Bir, Himachal Pradesh" },
  { label: "Registered in", value: siteConfig.jurisdiction },
  {
    label: "Founders",
    value: (
      <ul>
        {siteConfig.founders.map((f) => (
          <li key={f.name}>
            {f.name}, {f.college}, class of {f.graduated}
          </li>
        ))}
      </ul>
    ),
  },
  {
    label: "Platforms",
    value: (
      <>
        <a href={siteConfig.playStoreUrl} className={LINK}>Android</a>,{" "}
        <a href={siteConfig.appStoreUrl} className={LINK}>iOS</a> and web
      </>
    ),
  },
];

const FAQ = [
  {
    id: "what",
    q: `What does ${siteConfig.name} do?`,
    a: siteConfig.description,
  },
  {
    id: "who-owns",
    q: `Which company runs ${siteConfig.name}?`,
    a: `${siteConfig.name} is run by ${siteConfig.company}, a private limited company registered in ${siteConfig.jurisdiction}.`,
  },
  {
    id: "founders",
    q: `Who founded ${siteConfig.name}?`,
    a: `${siteConfig.name} was founded by four IIT Mandi graduates: ${FOUNDERS}. IIT Mandi is in Himachal Pradesh, the state where the pilot runs.`,
  },
  {
    id: "where",
    q: `Where does ${siteConfig.name} operate?`,
    a: "Collabs are live in Bir, Himachal Pradesh. We are opening more regions one at a time.",
  },
  {
    id: "contact",
    q: `How can investors or press contact ${siteConfig.name}?`,
    a: `Email ${siteConfig.email} and say who you are and what you would like to know.`,
  },
];

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-theme-beige">
      <StructuredData
        data={[
          { name: "Home", item: "/" },
          { name: "Company", item: "/company" },
        ]}
      />
      <StructuredData
        type="AboutPage"
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `${siteConfig.name}: ${TITLE}`,
          description: DESCRIPTION,
          url: `${siteConfig.url}/company`,
          mainEntity: { "@id": `${siteConfig.url}/#organization` },
        }}
      />
      <StructuredData type="FAQPage" data={faqJsonLd(FAQ)} />

      <div className="mx-auto w-full max-w-[860px] px-4 pb-6 pt-28 sm:px-6 sm:pt-32">
        <h1 className="font-jakarta text-[32px] font-extrabold leading-tight tracking-tight text-black text-balance sm:text-[44px]">
          {siteConfig.name} company profile
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-black/80 sm:text-[19px]">{siteConfig.description}</p>

        <dl className="mt-8 overflow-hidden rounded-[20px] border-[3px] border-black bg-white [box-shadow:6px_6px_0_var(--color-yellow-accent)]">
          {FACTS.map((f) => (
            <div key={f.label} className="grid gap-1 border-t-2 border-black/10 px-5 py-3 first:border-t-0 sm:grid-cols-[180px_1fr] sm:px-6">
              <dt className="font-jakarta text-[15px] font-bold text-black">{f.label}</dt>
              <dd className="text-[16px] text-black/80">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 text-[16px] leading-relaxed text-black/80 sm:text-[17px] [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-jakarta [&_h2]:text-[24px] [&_h2]:font-extrabold [&_h2]:leading-tight [&_h2]:text-black sm:[&_h2]:text-[28px] [&_li]:mb-2 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6">
          <h2>The problem</h2>
          <p>
            Cafés, stays and adventure businesses in small travel towns need fresh photos and videos to be found. Travel
            creators want meals, stays and experiences to cover. These swaps are often arranged in direct messages, where
            it is easy to skip the brief, the deadline and any record of who turned up.
          </p>

          <h2>How {siteConfig.name} works</h2>
          <ol>
            <li>A business posts a brief: the content it wants and what it offers for it.</li>
            <li>A creator finds it on the map and checks in at the place.</li>
            <li>Staff enter a code on the creator&apos;s phone to redeem the offer.</li>
            <li>The creator posts by the deadline and sends the links. Both sides leave a review.</li>
          </ol>
          <p>No cash changes hands for a collab.</p>

          <h2>What makes it different</h2>
          <ul>
            <li>The visit is confirmed by a check-in and a staff code.</li>
            <li>The brief, the offer and the deadline are set before the visit.</li>
            <li>Creators build a reliability record from the collabs they complete.</li>
          </ul>

          <h2>See it live</h2>
          <ul>
            <li>
              <Link href="/places" className={LINK}>Places listed on {siteConfig.name}</Link>
            </li>
            <li>
              <Link href="/business" className={LINK}>How it works for businesses</Link>
            </li>
            <li>
              <Link href="/creators" className={LINK}>How it works for creators</Link>
            </li>
            <li>
              <Link href="/about" className={LINK}>About the team</Link>
            </li>
          </ul>

          <h2>Contact</h2>
          <p>
            Investors, press and partners can write to{" "}
            <a href={`mailto:${siteConfig.email}?subject=Company%20enquiry`} className={LINK}>{siteConfig.email}</a>, or
            find us on{" "}
            <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className={LINK}>LinkedIn</a>.
          </p>
          <p className="text-[14px] text-black/70">
            This page is general information about the company. It is not an offer of, or an invitation to buy, shares or
            other securities.
          </p>
        </div>
      </div>

      <BusinessFaq title="Company questions" items={FAQ} />
    </div>
  );
}
