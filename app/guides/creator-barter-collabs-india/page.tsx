import Link from "next/link";
import { GuideLayout, guideMetadata, GuideTable, type GuideFaq } from "@/components/guides/GuideLayout";
import { siteConfig } from "@/lib/config/site";

const SLUG = "creator-barter-collabs-india";
export const metadata = guideMetadata(SLUG);

const FAQ: GuideFaq[] = [
  {
    id: "label",
    q: "Do creators have to label a barter post in India?",
    a: "Yes. The Advertising Standards Council of India (ASCI) treats meals, trips, hotel stays and free products as a material connection, so the post needs a disclosure label even when no money changes hands.",
  },
  {
    id: "which-label",
    q: "Which disclosure labels does ASCI accept?",
    a: "ASCI lists Advertisement, Ad, Sponsored, Collaboration, Partnership, Employee and Free gift, and says no other labels can be used.",
  },
  {
    id: "followers",
    q: "Does a creator need a big following for a barter collab?",
    a: "Not always. It is up to the business. On SeekKrr, most collabs are open to every creator who has opted in, though some businesses ask for verified handles.",
  },
  {
    id: "cost",
    q: "What does a barter collab cost the business?",
    a: "The cost of what you give away, such as a meal, a room night or a session, plus staff time. Agree what is included before the visit so there is no bill to argue about.",
  },
];

export default function BarterCollabsPage() {
  return (
    <GuideLayout
      slug={SLUG}
      faq={FAQ}
      answer={
        <p>
          Barter collaboration means a business gives a creator a meal, stay or experience, and the creator posts agreed content
          in return. No cash is paid. In India the post still has to carry a disclosure label such as #Ad or
          #Collaboration.
        </p>
      }
    >
      <h2>How does a barter collab work?</h2>
      <ol>
        <li>The business writes a brief: what it wants, what it offers, and by when.</li>
        <li>The creator accepts, or asks for dates and waits for approval.</li>
        <li>The creator visits and uses the offer.</li>
        <li>The creator posts the content with a disclosure label and sends the links.</li>
      </ol>

      <h2>What should the brief say?</h2>
      <GuideTable
        caption="What to agree in a barter collab brief"
        head={["Agree on", "Example"]}
        rows={[
          ["Content", "1 reel and 2 stories"],
          ["Offer", "Breakfast for two, drinks included"],
          ["Visit", "Any weekday, or dates approved in advance"],
          ["Deadline", "Posted within 7 days of the visit"],
          ["Usage rights", "Whether the business may repost the content, where, and for how long"],
          ["Disclosure", "The label that must appear on the post"],
        ]}
      />
      <p>Ask for honest content. Do not make a good review a condition of the offer.</p>

      <h2>How do you disclose a barter collab in India?</h2>
      <p>ASCI&apos;s guidance covers barter as well as paid posts:</p>
      <ul>
        <li>Meals, trips, hotel stays and free products all count as a material connection.</li>
        <li>Put the label up front, where people see it without scrolling. Do not bury it in the caption or your bio.</li>
        <li>
          On a video with no caption or text, a label must stay on screen for at least 3 seconds if the video is 15 seconds
          or shorter, and for at least a third of its length if it is longer than that but under 2 minutes.
        </li>
        <li>If a post breaks the rules, ASCI sends a notice to both the brand and the creator.</li>
      </ul>
      <p>
        Sources: ASCI&apos;s{" "}
        <a href="https://www.ascionline.in/social/faqs/" target="_blank" rel="noopener noreferrer">
          influencer FAQs
        </a>{" "}
        and{" "}
        <a href="https://ascionline.in/social/dos-dont" target="_blank" rel="noopener noreferrer">
          dos and don&apos;ts
        </a>
        , read in December 2026. This is general information, not legal advice. Barter can also have tax consequences, so
        ask your accountant.
      </p>

      <h2>Where do businesses find creators for barter?</h2>
      <GuideTable
        caption="Ways to find creators for barter collabs"
        head={["Route", "How it works", "Good to know"]}
        rows={[
          ["Direct messages", "You find creators and message them one by one", "You handle the brief, dates and follow-up yourself"],
          ["Influencer agency", "An agency finds creators and runs the campaign", "Ask what it charges on top of the barter"],
          [
            siteConfig.name,
            "You post a brief, and creators check in and redeem it with your staff code",
            "Our own app. Live in Bir, Himachal Pradesh, with more regions to come",
          ],
        ]}
      />
      <p>
        See <Link href="/business">how {siteConfig.name} works for businesses</Link> or{" "}
        <Link href="/creators">for creators</Link>.
      </p>
    </GuideLayout>
  );
}
