import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { DeletionStatusChecker } from "@/components/legal/DeletionStatusChecker";
import { siteConfig } from "@/lib/config/site";

// Meta's data-deletion callback sends people here as /data-deletion?code=<confirmation code>.
// Also linked from the privacy policy for YouTube.
// Public: no login, and the site has no middleware in front of it.

export const metadata: Metadata = {
    title: "Instagram and YouTube Data Deletion",
    description: `How to delete the Instagram and YouTube data ${siteConfig.name} keeps for creators, and check the status of a deletion request.`,
    alternates: { canonical: "/data-deletion" },
};

const h2 = "font-heading text-2xl font-bold mt-10 mb-4 border-b pb-2";
const p = "text-muted-foreground leading-relaxed mb-4 text-lg";
const ul = "list-disc pl-6 mb-6 space-y-2 text-muted-foreground text-lg";
const strong = "font-semibold text-foreground";
const link = "text-primary hover:underline font-medium";

export default function DataDeletionPage() {
    const email = (
        <a href={`mailto:${siteConfig.email}`} className={link}>
            {siteConfig.email}
        </a>
    );

    return (
        <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8 mt-16">
            <div className="max-w-4xl mx-auto">
                <AnimatedSection amount={0} delay={0.1} className="bg-card shadow-sm border rounded-3xl overflow-hidden">
                    <div className="p-8 sm:p-12 w-full text-foreground/90 font-sans">
                        <h1 className="font-heading text-3xl font-extrabold mb-6">Delete your Instagram or YouTube data</h1>
                        <p className={p}>
                            Creators can connect an Instagram Business or Creator account to {siteConfig.name} through
                            Meta&apos;s login, where our app is called <strong className={strong}>SeekKrr Creators</strong>.
                            They can also connect a YouTube channel by signing in with Google. Here is what we keep
                            from each and how to have it deleted.
                        </p>
                        <p className={p}>
                            <a href="#youtube" className={link}>
                                Jump to YouTube
                            </a>
                        </p>

                        <h2 className={h2}>Check an Instagram deletion request</h2>
                        <DeletionStatusChecker />

                        <h2 className={h2}>What we keep from Instagram</h2>
                        <p className={p}>When you connect Instagram, we read:</p>
                        <ul className={ul}>
                            <li className="pl-2">
                                Your username, name, profile picture, and follower, following and post counts.
                            </li>
                            <li className="pl-2">
                                Account insights: reach, views, accounts engaged, interactions, likes, comments, shares
                                and saves.
                            </li>
                            <li className="pl-2">
                                Your posts, reels and stories, with their views, reach, likes, comments, saves, shares
                                and average watch time.
                            </li>
                            <li className="pl-2">
                                Your audience&apos;s cities, countries, ages and genders, once your account has 100 or
                                more followers.
                            </li>
                        </ul>
                        <p className={p}>
                            We use it to confirm the account is yours, to show your numbers to you, to the businesses you
                            collaborate with and to the {siteConfig.name} team, and to match you with businesses. We never
                            post for you, never read or send your messages, and don&apos;t log any events for you. The
                            access token Meta gives us is stored encrypted.
                        </p>
                        <p className={p}>
                            If you disconnect Instagram, we stop reading your account and drop the access token, but we
                            keep what we already have (your profile shows Instagram as disconnected, and you can
                            reconnect) until you ask us to delete it.
                        </p>

                        <h2 className={h2}>How to delete your Instagram data</h2>
                        <ol className="list-decimal pl-6 mb-6 space-y-4 text-muted-foreground text-lg">
                            <li className="pl-2">
                                <strong className={strong}>On Instagram or Facebook.</strong> In Instagram, go to Settings
                                → Website permissions → Apps and websites. On Facebook, go to Settings &amp; privacy →
                                Settings → Business integrations. Choose SeekKrr Creators, remove it, and ask for your
                                data to be deleted. Meta passes the request to us, we delete your data straight away, and
                                you get a confirmation code to check above.
                            </li>
                            <li className="pl-2">
                                <strong className={strong}>In the {siteConfig.name} app.</strong> Delete your account
                                from the Profile tab: Delete Account, at the bottom. Your Instagram data is deleted with it.
                            </li>
                            <li className="pl-2">
                                <strong className={strong}>By email.</strong> Write to {email} from the email address
                                on your {siteConfig.name} account and ask us to delete your Instagram data (the same email can cover YouTube too).
                            </li>
                        </ol>

                        <h2 className={h2}>What gets deleted from Instagram</h2>
                        <ul className={ul}>
                            <li className="pl-2">The connection to your Instagram account, and its access token.</li>
                            <li className="pl-2">
                                The insights, audience data and post, reel and story stats we stored.
                            </li>
                        </ul>
                        <p className={p}>
                            The Instagram handle you typed on your creator profile stays, but it is no longer marked as
                            verified.
                        </p>

                        <h2 id="youtube" className={h2}>
                            What we keep from YouTube
                        </h2>
                        <p className={p}>
                            When you connect YouTube, {siteConfig.name} reads your channel with read-only access:
                        </p>
                        <ul className={ul}>
                            <li className="pl-2">Your channel name and handle, subscriber count and total views.</li>
                            <li className="pl-2">Your videos, with their view, like and comment counts.</li>
                            <li className="pl-2">
                                Your last 30 days of views, watch time, likes, comments, shares and subscribers gained.
                            </li>
                            <li className="pl-2">
                                Your audience&apos;s countries, cities, ages and genders, as totals.
                            </li>
                        </ul>
                        <p className={p}>
                            We use it to confirm the channel is yours and to show real numbers to you, to the businesses
                            you apply to and to the {siteConfig.name} team. We never upload, post or comment for you,
                            and we never sell your data. The access token Google gives us is stored encrypted. We refresh
                            your data every day and never keep any of it for more than 30 days without refreshing it.
                        </p>

                        <h2 className={h2}>How to delete your YouTube data</h2>
                        <ol className="list-decimal pl-6 mb-6 space-y-4 text-muted-foreground text-lg">
                            <li className="pl-2">
                                <strong className={strong}>In the {siteConfig.name} app.</strong> Disconnect YouTube from
                                your creator profile. We delete your YouTube data within 7 days.
                            </li>
                            <li className="pl-2">
                                <strong className={strong}>In your Google account.</strong> Remove {siteConfig.name} at{" "}
                                <a
                                    href="https://security.google.com/settings/security/permissions"
                                    className={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Google&apos;s security settings
                                </a>
                                . Once access is revoked, we delete your YouTube data within 7 days.
                            </li>
                            <li className="pl-2">
                                <strong className={strong}>By email.</strong> Write to {email} from the email address
                                on your {siteConfig.name} account. One email can cover your Instagram data, your YouTube
                                data, or both.
                            </li>
                        </ol>
                        <p className={p}>
                            We delete the connection to your channel, its access token, and the channel stats, video
                            stats, analytics and audience data we stored. Your channel is then no longer marked as
                            verified on your creator profile.
                        </p>

                        <h2 className={h2}>Questions</h2>
                        <p className={p}>
                            Email {email}. Our{" "}
                            <Link href="/privacy" className={link}>
                                Privacy Policy
                            </Link>{" "}
                            covers the rest of how we handle your data.
                        </p>
                    </div>
                </AnimatedSection>
            </div>
        </div>
    );
}
