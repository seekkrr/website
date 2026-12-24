import type { Metadata } from "next";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { siteConfig } from "@/lib/config/site";
import { MarkdownPolicy } from "@/components/legal/MarkdownPolicy";
import { getMarkdownPolicy } from "@/lib/utils/policy";

export const metadata: Metadata = {
    title: "Terms of Service",
    description: `Terms of Service for ${siteConfig.name}. Rules and guidelines for using our platform.`,
    alternates: { canonical: "/terms" },
};

export default async function TermsOfServicePage() {
    const content = await getMarkdownPolicy("terms-and-conditions");

    return (
        <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8 mt-16">
            <div className="max-w-4xl mx-auto">
                <AnimatedSection amount={0} delay={0.1} className="bg-card shadow-sm border rounded-3xl overflow-hidden">
                    <div className="p-8 sm:p-12">
                        <MarkdownPolicy content={content} />
                    </div>
                </AnimatedSection>
            </div>
        </div>
    );
}
