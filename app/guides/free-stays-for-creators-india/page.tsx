import Link from "next/link";
import { GuideLayout, guideMetadata, GuideTable, type GuideFaq } from "@/components/guides/GuideLayout";
import { siteConfig } from "@/lib/config/site";

const SLUG = "free-stays-for-creators-india";
export const metadata = guideMetadata(SLUG);

const FAQ: GuideFaq[] = [
  {
    id: "small",
    q: "Can small creators get free stays?",
    a: "Yes, if the property says yes. Clear examples of your work and a specific offer help. On SeekKrr, most collabs are open to every creator who has opted in, and reliability and ratings count for more than follower numbers.",
  },
  {
    id: "disclose",
    q: "Do I have to disclose a free stay?",
    a: "Yes. In India, ASCI counts hotel stays and trips as a material connection. Use a label it accepts, such as Ad, Collaboration or Free gift, and put it where people see it straight away.",
  },
  {
    id: "seekkrr",
    q: "How do I join SeekKrr as a creator?",
    a: "Register with Google, add your phone number and a social link, and wait for approval, usually within 2 working days. You need to be 18 or older to take part in collabs. Collabs are live in Bir, Himachal Pradesh, for now.",
  },
];

export default function FreeStaysPage() {
  return (
    <GuideLayout
      slug={SLUG}
      faq={FAQ}
      answer={
        <p>
          Creators in India usually get a free stay in one of three ways: a collab app, a direct pitch to the property, or
          a volunteer exchange. The first two swap content for the stay. The third usually swaps your working hours.
        </p>
      }
    >
      <h2>Which route suits you?</h2>
      <GuideTable
        caption="Ways to get a free stay in India as a creator"
        head={["Route", "What you give", "Best for"]}
        rows={[
          [`Collab app, such as ${siteConfig.name}`, "Content that follows a written brief", "Short stays with clear terms"],
          ["Direct pitch to a hostel or homestay", "Whatever you both agree", "Places you already want to visit"],
          ["Volunteer exchange, such as Worldpackers or Workaway", "Usually set hours of help each week", "Longer, slower trips"],
        ]}
      />
      <p>
        Workaway, for example, says to expect{" "}
        <a href="https://www.workaway.info/en/info/how-it-works/workawayer" target="_blank" rel="noopener noreferrer">
          around 4 to 5 hours of help a day, 5 days a week
        </a>
        , in exchange for food and a place to stay, and it charges a membership fee. {siteConfig.name} is our own app, and it
        is live in Bir, Himachal Pradesh, for now.
      </p>

      <h2>How do you pitch a property directly?</h2>
      <ol>
        <li>Pick places that suit your content, and look at what they already post.</li>
        <li>Say exactly what you will make, and when you will post it.</li>
        <li>Link two or three pieces of similar work.</li>
        <li>Offer dates outside weekends and holidays, when rooms are more likely to be empty.</li>
        <li>Get the agreement in writing, even if that is just a message.</li>
      </ol>

      <h3>A pitch you can copy</h3>
      <blockquote className="mb-4 border-l-4 border-theme-yellow pl-4">
        <p>
          Hi [name], I make [type] videos about [topic]. I&apos;ll be in [town] from [date] to [date]. Would you host me for
          [number] nights in exchange for [1 reel and 3 stories], posted within [7] days? You could repost them on your own
          page. Here are two similar pieces: [links]. I&apos;d label the posts as a collaboration.
        </p>
      </blockquote>

      <h2>What should you agree before you arrive?</h2>
      <ul>
        <li>Nights, room type, and whether food is included</li>
        <li>The number and type of posts, and the deadline</li>
        <li>Whether the property can reuse your content, and for how long</li>
        <li>What happens if either side cancels</li>
        <li>That you will give your honest opinion</li>
      </ul>

      <h2>How do free stays work on {siteConfig.name}?</h2>
      <p>
        Open the map, find a stay marked open for collabs, and read the brief. Some let you walk in, and others ask you to
        request dates first. Check in when you arrive, redeem the offer with the staff code, then post by the deadline. If
        your plans change, cancel before the visit, because missed deadlines count against your reliability.
      </p>
      <p>
        <Link href="/creators">Register as a creator</Link>, or read{" "}
        <Link href="/guides/creator-barter-collabs-india">how barter collabs work in India</Link>.
      </p>
    </GuideLayout>
  );
}
