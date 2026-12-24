"use client";

import type { ComponentProps } from "react";
import { motion } from "framer-motion";
import { CloudinaryIcons } from "@/lib/config/assets";
import { siteConfig } from "@/lib/config/site";
import { FloatingIcon } from "@/components/ui/FloatingIcon";

// The icons around the statement pop when you hover or press them.
const HoverIcon = (props: Omit<ComponentProps<typeof FloatingIcon>, "interactive">) => (
  <FloatingIcon interactive {...props} />
);

export function EarlyAccess() {
  return (
    <>
      <section className="w-full bg-theme-beige overflow-hidden pt-6 pb-24 lg:pt-8 lg:pb-32 flex justify-center items-center min-h-[350px] lg:min-h-[450px]">
        <div className="w-full max-w-[1240px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] xl:grid-cols-[1fr_600px_1fr] items-center gap-8 lg:gap-12">
          {/* Mobile Top Icons (Visible < lg) */}
          <div className="flex lg:hidden w-full items-center justify-between px-2 sm:px-12 mb-4 animate-drift motion-reduce:animate-none">
            <HoverIcon src={CloudinaryIcons.boat} alt="Boat Icon" />
            <HoverIcon
              src={CloudinaryIcons.sleepingBag}
              alt="Sleeping Bag Icon"
            />
            <HoverIcon src={CloudinaryIcons.tent} alt="Tent Icon" />
          </div>

          {/* Left Icons Matrix (Desktop) */}
          <div className="hidden lg:flex flex-col items-center justify-center relative h-[300px] w-full">
            {/* Top Left (Yellow Boat) - further left */}
            <div className="absolute top-0 right-[40%] xl:right-[50%]">
              <HoverIcon src={CloudinaryIcons.boat} alt="Boat Icon" />
            </div>
            {/* Middle Left (Orange Sleeping Bag) - closer to pill */}
            <div className="absolute top-[45%] xl:top-1/2 -translate-y-1/2 right-[10%] xl:right-[15%]">
              <HoverIcon
                src={CloudinaryIcons.sleepingBag}
                alt="Sleeping Bag Icon"
              />
            </div>
            {/* Bottom Left (Blue Tent) - further left */}
            <div className="absolute bottom-0 right-[40%] xl:right-[50%]">
              <HoverIcon src={CloudinaryIcons.tent} alt="Tent Icon" />
            </div>
          </div>

          {/* One app for everyone. The only download button is in the hero, so this says it in words. */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center justify-center text-center mx-auto w-full max-w-[600px]"
          >
            <h2 className="font-handwriting text-[40px] sm:text-[50px] lg:text-[56px] xl:text-[60px] leading-[1.1] text-black font-bold tracking-wide whitespace-pre-line">
              {"One app for\nbusinesses and creators"}
            </h2>
            <p className="mt-4 max-w-[520px] font-sans text-[16px] leading-relaxed text-black/75 md:text-[18px]">
              {siteConfig.description}
            </p>
          </motion.div>

          {/* Right Icons Matrix */}
          <div className="hidden lg:flex flex-col items-center justify-center relative h-[300px] w-full">
            {/* Top Right (Yellow Coffee) - further right */}
            <div className="absolute top-0 left-[40%] xl:left-[50%]">
              <HoverIcon src={CloudinaryIcons.coffee} alt="Coffee Icon" />
            </div>
            {/* Middle Right (Orange Backpack) - closer to pill */}
            <div className="absolute top-[45%] xl:top-1/2 -translate-y-1/2 left-[10%] xl:left-[15%]">
              <HoverIcon
                src={CloudinaryIcons.backpack}
                alt="Backpack Icon"
              />
            </div>
            {/* Bottom Right (Blue Balloon) - further right */}
            <div className="absolute bottom-0 left-[40%] xl:left-[50%]">
              <HoverIcon
                src={CloudinaryIcons.balloon}
                alt="Hot Air Balloon Icon"
              />
            </div>
          </div>

          {/* Mobile Bottom Icons (Visible < lg) */}
          <div className="flex lg:hidden w-full items-center justify-between px-2 sm:px-12 mt-4 animate-drift-alt motion-reduce:animate-none">
            <HoverIcon src={CloudinaryIcons.coffee} alt="Coffee Icon" />
            <HoverIcon src={CloudinaryIcons.backpack} alt="Backpack Icon" />
            <HoverIcon
              src={CloudinaryIcons.balloon}
              alt="Hot Air Balloon Icon"
            />
          </div>
        </div>
      </section>
    </>
  );
}
