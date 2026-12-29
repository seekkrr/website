import { Metadata } from "next";
import { HeroWhisperChain, EarlyAccess, BuiltForExplorers, WhatYouGet, FreedomSection, TheSeekKrrWay, TravelWithSeekKrr } from "@/components/sections";
import { siteConfig } from "@/lib/config/site";
import { PartnerWall } from "@/components/business/PartnerWall";

const description = siteConfig.description;

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description,
  keywords: [
    "word of mouth for businesses",
    "travel creator collabs",
    "UGC for cafés and stays",
    "hidden gems in Bir",
    "Bir Billing cafés and stays",
    "travel app India",
  ],
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-theme-beige">
      {/* Hero Section: the whisper chain, one creator visit passed along until someone books */}
      <HeroWhisperChain />

      {/* Early Access / Tools Section */}
      <EarlyAccess />

      {/* The SeekKrr Way Section */}
      <TheSeekKrrWay />

      {/* Built For Explorers Section */}
      <BuiltForExplorers />

      {/* What You Get Section */}
      <WhatYouGet />

      {/* Partner wall: featured SeekKrr businesses (hidden when there are none) */}
      <PartnerWall />

      {/* Freedom Section */}
      <FreedomSection />

      {/* Travel With SeekKrr — Bird Orbit */}
      <TravelWithSeekKrr />
    </div>
  );
}
