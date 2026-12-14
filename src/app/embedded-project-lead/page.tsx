import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import EPLHero from "@/components/embedded-project-lead/EPLHero";
import EPLGap from "@/components/embedded-project-lead/EPLGap";
import EPLCaseStudy from "@/components/embedded-project-lead/EPLCaseStudy";
import EPLSteps from "@/components/embedded-project-lead/EPLSteps";
import EPLCTA from "@/components/embedded-project-lead/EPLCTA";
import Footer from "@/components/Footer";
import type { Variant } from "@/components/embedded-project-lead/content";

// Campaign destination for the RevWisely LinkedIn flight (ads B and C, 2026-11).
// Copy source: life_os magnetiz/ads/2026-11-04-revwisely-tpm/campaign-copy-2026-11-06.md
// Not in the sitemap, noindex until Jason's publish yes.
export const metadata: Metadata = {
  title: "Embedded Project Lead | RevWisely",
  description:
    "A senior RevWisely project lead runs one initiative with your teams and leaves a running system behind.",
  robots: { index: false, follow: false },
};

export default async function EmbeddedProjectLeadPage({
  searchParams,
}: {
  searchParams: Promise<{ s?: string }>;
}) {
  const { s } = await searchParams;
  const variant: Variant = s === "salesforce" ? "salesforce" : "ops";
  return (
    <>
      <Navbar />
      <EPLHero variant={variant} />
      <EPLGap />
      <EPLCaseStudy />
      <EPLSteps />
      <EPLCTA />
      <Footer />
    </>
  );
}
