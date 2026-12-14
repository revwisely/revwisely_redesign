// Copy source: life_os magnetiz/ads/2026-11-04-revwisely-tpm/campaign-copy-2026-11-06.md
export type Variant = "ops" | "salesforce";

export const HEROES: Record<
  Variant,
  { eyebrow: string; lead: string; accent: string; sub: string }
> = {
  ops: {
    eyebrow: "Scaling Operations",
    lead: "The company outgrew the process.",
    accent: "Who rebuilds it?",
    sub: "A senior RevWisely project lead rebuilds your processes and systems at the pace of growth.",
  },
  salesforce: {
    eyebrow: "Salesforce Process Strategy",
    lead: "You already pay for Salesforce.",
    accent: "Let’s make it do the work.",
    sub: "A senior RevWisely project lead runs your Salesforce project. Faster delivery, quicker time to value, handed to your team.",
  },
};
