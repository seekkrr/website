import { siteFeatures } from "@/lib/config/site";

// Kept out of CreatorCollabs (a client component) so the server page can also
// turn it into FAQPage structured data.
export const CREATOR_FAQ = [
  {
    id: "followers",
    q: "Do I need a big following?",
    a: siteFeatures.matchmaking
      ? "No. Most collabs are open to every creator who has opted in. Some businesses ask for verified handles, and in SeekKrr Match your reliability and ratings count for more than follower numbers."
      : "No. Most collabs are open to every creator who has opted in. Some businesses ask for verified handles, and your reliability and ratings count for more than follower numbers.",
  },
  {
    id: "paid",
    q: "Are collabs paid?",
    a:
      "Collabs are exchanges: a stay, a meal or an experience for content. No cash changes hands." +
      (siteFeatures.quests ? " What you earn from quests works exactly as before." : ""),
  },
  {
    id: "ahead",
    q: "Can I plan a visit before I get there?",
    a: "Yes. Some collabs show Request visit: pick your dates and the business approves. On the day, check in and redeem as usual.",
  },
  {
    id: "late",
    q: "What if I can't post in time?",
    a: "Every brief says how many days you have to post. If plans change, cancel the collab from My Collabs before your visit. Missed deadlines count against your reliability.",
  },
  {
    id: "safety",
    q: "What if something feels off at a visit?",
    a: "Leave, then report the business from the app. Reports go to our moderation team, and you can block a business so it never shows up for you again. Your phone number and email are only shared once a business approves your request.",
  },
  {
    id: "where",
    q: "Where can I collab?",
    a: "We're starting in Bir, Himachal Pradesh, and opening more regions soon. Collab pins only appear on the map where collabs are live.",
  },
];
