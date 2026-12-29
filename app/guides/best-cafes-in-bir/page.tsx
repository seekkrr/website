import Link from "next/link";
import { GuideLayout, guideMetadata, GuideTable, type GuideFaq } from "@/components/guides/GuideLayout";
import { directionsUrl, formatClock, formatHours, formatSpend } from "@/components/places/placeData";
import { StructuredData } from "@/components/seo/StructuredData";
import {
  getPublicBusiness,
  getPublicBusinesses,
  type BusinessPlace,
  type PublicBusiness,
  type PublicBusinessDetail,
} from "@/lib/collabs";
import { siteConfig } from "@/lib/config/site";

export const revalidate = 3600;

const SLUG = "best-cafes-in-bir";
export const metadata = guideMetadata(SLUG);

interface Cafe {
  slug: string;
  name: string;
  text: string | null;
  /** The café's own location in Bir: a business can have others. */
  place: BusinessPlace;
}

const isBir = (region: string | null) => !!region && /^bir\b/i.test(region);
const isCafe = (p: BusinessPlace) => [...p.categories, ...p.sub_categories].some((c) => /^caf[eé]$/i.test(c.trim()));

function toCafe(b: PublicBusinessDetail): Cafe | null {
  const place = b.places.find((p) => isBir(p.region_name ?? b.region_name) && isCafe(p));
  if (!place) return null;
  return { slug: b.slug, name: b.name, text: b.description ?? place.description ?? b.tagline, place };
}

/** Every café in Bir on SeekKrr, A to Z, with its live prices and hours. Throws if the API fails. */
async function fetchCafes(): Promise<Cafe[]> {
  const businesses: PublicBusiness[] = [];
  let totalPages = 1;
  for (let page = 1; page <= totalPages; page++) {
    const list = await getPublicBusinesses({ category: "Cafe", page, page_size: 60 }, revalidate);
    if (!list) throw new Error("Café list unavailable");
    businesses.push(...list.items);
    totalPages = list.total_pages;
  }
  // A listing can leave its region empty; its place still says where it is.
  const candidates = businesses.filter((b) => !b.region_name || isBir(b.region_name));
  const details = await Promise.all(candidates.map((b) => getPublicBusiness(b.slug, revalidate)));
  return details
    .map((b) => b && toCafe(b))
    .filter((c): c is Cafe => !!c)
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * On a live site a failed refresh must throw, so ISR keeps serving the last good page.
 * During a build there is no last good page, and an API outage must not break the deploy.
 */
async function loadCafes(): Promise<Cafe[]> {
  try {
    return await fetchCafes();
  } catch (err) {
    if (process.env.NEXT_PHASE === "phase-production-build") return [];
    throw err;
  }
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const minutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Closing time in minutes; at or before opening means it closes after midnight. */
const closing = (p: BusinessPlace) => {
  const close = minutes(p.closes_at!);
  return close <= minutes(p.opens_at!) ? close + 24 * 60 : close;
};

/** Answers worked out from the listings, so they can't drift away from the table. */
function buildFaq(cafes: Cafe[]): GuideFaq[] {
  const faq: GuideFaq[] = [];

  const withMin = cafes.filter((c) => c.place.min_expense);
  const withMax = cafes.filter((c) => c.place.max_expense);
  if (withMin.length > 1 && withMax.length > 1) {
    const low = withMin.reduce((a, b) => (b.place.min_expense! < a.place.min_expense! ? b : a));
    const high = withMax.reduce((a, b) => (b.place.max_expense! > a.place.max_expense! ? b : a));
    faq.push({
      id: "cost",
      q: "How much does a café meal cost in Bir?",
      a: `At the cafés listed here, expect about ${inr(low.place.min_expense!)} to ${inr(high.place.max_expense!)} per person. ${low.name} starts lowest, from ${inr(low.place.min_expense!)}. ${high.name} has the highest upper end, at ${inr(high.place.max_expense!)}.`,
    });
  }

  const timed = cafes.filter((c) => c.place.opens_at && c.place.closes_at);
  if (timed.length > 1) {
    const early = timed.reduce((a, b) => (minutes(b.place.opens_at!) < minutes(a.place.opens_at!) ? b : a));
    const late = timed.reduce((a, b) => (closing(b.place) > closing(a.place) ? b : a));
    faq.push({
      id: "hours",
      q: "Which cafés in Bir open earliest and close latest?",
      a: `Of the cafés listed here, ${early.name} opens earliest, at ${formatClock(early.place.opens_at!)}, and ${late.name} closes latest, at ${formatClock(late.place.closes_at!)}. Hours can change with the season, so call before a special trip.`,
    });
  }
  return faq;
}

export default async function BestCafesInBirPage() {
  const cafes = await loadCafes();
  const faq = buildFaq(cafes);
  const names = new Intl.ListFormat("en-IN").format(cafes.map((c) => c.name));

  return (
    <GuideLayout
      slug={SLUG}
      faq={faq}
      answer={
        cafes.length > 0 ? (
          <p>
            Cafés to try in Bir, Himachal Pradesh, include {names}. {faq[0]?.a}
          </p>
        ) : (
          <p>
            We couldn&apos;t load the café list just now. See <Link href="/places">all places on SeekKrr</Link> instead.
          </p>
        )
      }
    >
      <p>
        <strong>How we chose:</strong> these are the cafés in Bir listed on {siteConfig.name}, our own app, in alphabetical
        order. Some of them host creators through it. This is not a ranking, and Bir has other cafés that are not listed
        here.
      </p>

      {cafes.length > 0 && (
        <>
          <StructuredData
            type="ItemList"
            data={{
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: "Cafés in Bir, Himachal Pradesh",
              itemListElement: cafes.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: c.name,
                url: `${siteConfig.url}/places/${c.slug}`,
              })),
            }}
          />
          <h2>Cafés in Bir compared</h2>
          <GuideTable
            caption="Cafés in Bir: usual spend and opening hours"
            head={["Café", "Usual spend", "Opening hours"]}
            rows={cafes.map((c) => [
              <Link key={c.slug} href={`/places/${c.slug}`}>
                {c.name}
              </Link>,
              formatSpend(c.place.min_expense, c.place.max_expense) ?? "Not listed",
              formatHours(c.place.opens_at, c.place.closes_at) ?? "Not listed",
            ])}
          />
          <p>Prices and hours come from each café&apos;s SeekKrr listing and update when the listing does.</p>

          <h2>What each café says about itself</h2>
          {cafes.map((c) => {
            const directions = directionsUrl(c.place);
            return (
              <section key={c.slug}>
                <h3>{c.name}</h3>
                {c.text && <blockquote className="mb-3 border-l-4 border-theme-yellow pl-4">{c.text}</blockquote>}
                <p>
                  {c.place.address && <>Address: {c.place.address}. </>}
                  <Link href={`/places/${c.slug}`}>Photos and details</Link>
                  {directions && (
                    <>
                      {" · "}
                      <a href={directions} target="_blank" rel="noopener noreferrer">
                        Directions to {c.name}
                      </a>
                    </>
                  )}
                </p>
              </section>
            );
          })}
        </>
      )}

      <h2>Run a café in Bir?</h2>
      <p>
        You can <Link href="/business">list it on {siteConfig.name}</Link> and host creators in exchange for content.
      </p>
    </GuideLayout>
  );
}
