import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/config/site";

// The contact page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact ${siteConfig.name} with questions about listing your business, creator collabs or the app. Email ${siteConfig.email} or send us a message.`,
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
