import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { siteConfig } from "@/lib/config/site";
import { CloudinaryIcons } from "@/lib/config/assets";
import { themeColors } from "@/lib/config/theme";
import { profiles } from "@/lib/data/profiles";

import { StructuredData } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  title: "About us: what we do and who we are",
  description: siteConfig.description,
  alternates: {
    canonical: "/about",
  },
};

const SketchUnderline = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="100%"
    height="13"
    viewBox="0 0 304 13"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
  >
    <path
      d="M2.5 7.5C50.5 4.5 150.5 1.5 301.5 5.5"
      stroke="black"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-theme-beige font-jakarta pt-32 pb-6 px-6 overflow-hidden">
      <StructuredData
        data={[
          { name: "Home", item: "/" },
          { name: "About", item: "/about" },
        ]}
      />
      <AnimatedSection className="max-w-6xl mx-auto">
        <h1 className="text-center text-5xl md:text-6xl font-extrabold text-black mb-16 tracking-tight">
          About Us
        </h1>

        {/* Plain-words description: the part search and AI engines quote */}
        <section
          aria-labelledby="what-is-seekkrr"
          className="border-[2px] border-black rounded-xl w-full max-w-[860px] mx-auto py-10 px-6 md:px-12 bg-white shadow-sm mb-12 text-[16px] md:text-[18px] leading-relaxed text-black/80"
        >
          <h2 id="what-is-seekkrr" className="text-2xl md:text-3xl font-bold mb-4 text-black">
            What is {siteConfig.name}?
          </h2>
          <p className="mb-6">{siteConfig.description}</p>

          <h3 className="text-lg md:text-xl font-bold mb-2 text-black">How does it work?</h3>
          <ul className="list-disc pl-5 space-y-2 mb-6">
            <li>
              <strong>Businesses</strong> post a brief: the content they want, and the meal, stay or experience they
              offer for it.{" "}
              <Link href="/business" className="underline underline-offset-4">
                {siteConfig.name} for businesses
              </Link>
            </li>
            <li>
              <strong>Creators</strong> find briefs on the map, check in at the place, redeem the offer with a staff
              code and post.{" "}
              <Link href="/creators" className="underline underline-offset-4">
                {siteConfig.name} for creators
              </Link>
            </li>
            <li>
              <strong>Travellers</strong> use the same map to find cafés, stays and adventures.{" "}
              <Link href="/places" className="underline underline-offset-4">
                Places on {siteConfig.name}
              </Link>
            </li>
          </ul>

          <h3 className="text-lg md:text-xl font-bold mb-2 text-black">Where is it available?</h3>
          <p className="mb-6">
            Collabs are live in Bir, Himachal Pradesh, and we are opening more regions one at a time. The app is on
            Android and iOS.
          </p>

          <h3 className="text-lg md:text-xl font-bold mb-2 text-black">Who runs it?</h3>
          <p>
            {siteConfig.name} is run by {siteConfig.company}, registered in {siteConfig.jurisdiction}. It was
            founded by four IIT Mandi graduates: {new Intl.ListFormat("en-GB").format(siteConfig.founders.map((f) => f.name))}. Reach us at{" "}
            <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4">
              {siteConfig.email}
            </a>
            , or read the{" "}
            <Link href="/company" className="underline underline-offset-4">
              company profile
            </Link>
            .
          </p>
        </section>

        {/* Mission / Goal Box */}
        <div className="border-[2px] border-black rounded-xl w-full max-w-[860px] mx-auto py-12 px-6 md:px-12 text-center bg-white shadow-sm mb-12">
          <h2 className="text-xl md:text-2xl font-bold mb-6 text-black tracking-wide">
            Who are we?
          </h2>
          <p
            className="font-handwriting text-3xl md:text-[2.5rem] mb-12 tracking-tight"
            style={{ textShadow: `2px 2px 0 ${themeColors.about.yellow}` }}
          >
            Corporates and Solo Travellers
          </p>

          <h2 className="text-xl md:text-2xl font-bold mb-6 text-black tracking-wide">
            Our Goal
          </h2>

          <div className="flex flex-col items-center gap-6">
            <p
              className="font-handwriting text-3xl md:text-[2.5rem] tracking-wide"
              style={{ textShadow: `2px 2px 0px ${themeColors.about.blue}` }}
            >
              To replace the{" "}
              <span className="relative inline-block">
                Fear of Unknown
                <SketchUnderline className="absolute -bottom-3 left-0 right-0 w-[105%] -ml-[2.5%]" />
              </span>
            </p>

            <p
              className="font-handwriting text-3xl md:text-[2.5rem] tracking-wide mt-2"
              style={{ textShadow: `2px 2px 0px ${themeColors.about.blue}` }}
            >
              with the{" "}
              <span className="relative inline-block">
                Thrill of Discovery
                <SketchUnderline className="absolute -bottom-3 left-0 right-0 w-[105%] -ml-[2.5%]" />
              </span>
            </p>
          </div>
        </div>

        {/* Team Profiles */}
        <h2 className="sr-only">The team</h2>
        <div className="w-full max-w-[1080px] mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-10 mb-12 justify-items-center">
          {profiles.map((profile, i) => (
            <AnimatedSection
              key={profile.name}
              className="flex flex-col items-center"
              delay={0.1 * (i + 1)}
            >
              {/* Profile Image Wrap */}
              <div className="relative w-[150px] h-[150px] md:w-[160px] md:h-[160px] lg:w-[170px] lg:h-[170px] mb-4 md:mb-5 hover:-translate-y-1 transition-transform duration-300">
                <Image
                  src={profile.image}
                  alt={`${profile.name} Photo`}
                  fill
                  sizes="(max-width: 768px) 150px, (max-width: 1024px) 160px, 170px"
                  className="object-contain"
                />
              </div>

              {/* Info Box */}
              <div
                className="border border-black rounded-2xl bg-theme-beige py-5 px-6 w-full max-w-[260px] flex flex-col justify-center items-center"
                style={{ boxShadow: `4px 4px 0px 0px ${profile.shadowColor}` }}
              >
                <h3 className="text-[22px] font-normal mb-2 text-black">
                  {profile.name}
                </h3>
                <p className="text-[14px] text-zinc-700 leading-[1.4] font-light text-center">
                  "{profile.quote}"
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Dear Reader Letter: the image is handwriting, so its words are repeated as text */}
        <div className="sr-only">
          <h2>A letter to the reader</h2>
          <p>
            Dear Reader, one traveler to another, we all share the thrill of the first adventure, the joy of meeting
            strangers and becoming friends for life, and meeting locals that expand your knowledge of the world and
            yourself!
          </p>
          <p>
            We are building SeekKrr for explorers, people who take the extra step to seek what others chose to ignore.
            By connecting the Seeker (You), and the Local (people, stories and culture), we want to build a platform
            and community every traveler can depend on when they want to take the extra step.
          </p>
        </div>
        <AnimatedSection
          className="-mt-10 mb-10 max-w-4xl mx-auto flex justify-center"
          delay={0.4}
        >
          <div className="relative w-full max-w-[700px] aspect-[4/3] rounded-lg overflow-hidden flex justify-center items-center group">
            <Image
              src={CloudinaryIcons.dearReaderLetter}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 700px"
              className="object-contain group-hover:scale-[1.02] transition-transform duration-500 will-change-transform"
            />
          </div>
        </AnimatedSection>
      </AnimatedSection>
    </div>
  );
}
