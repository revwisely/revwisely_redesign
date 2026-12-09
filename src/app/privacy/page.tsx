import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | RevWisely",
  description:
    "How RevWisely collects, uses and protects personal information on revwisely.com and in our LinkedIn lead forms.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "December 9, 2026";
const CONTACT = "it@revwisely.com";

const sections: { heading: string; body: (string | string[])[] }[] = [
  {
    heading: "Who we are",
    body: [
      "RevWisely LLC (\"RevWisely\", \"we\", \"us\") runs revwisely.com. This policy explains what personal information we collect through the site and through our LinkedIn lead forms, how we use it, and the choices you have.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "Information you give us:",
      [
        "Newsletter sign-ups: your email address.",
        "Meeting bookings: the name, email and answers you enter when you book time with us through Calendly.",
        "LinkedIn lead forms: the details you choose to share when you submit one of our forms on LinkedIn, such as your name, email, company and job title.",
        "Anything you send us by email or tell us in a conversation.",
      ],
      "Information collected automatically when you visit the site:",
      [
        "Usage data such as pages viewed, clicks, scrolling, browser and device type, referring page, IP address and the date and time of your visit.",
        "Business visitor identification. We use RB2B, which may match a visit to a professional profile, such as your name, job title, company and LinkedIn profile, so we can understand which companies are interested in our work.",
      ],
    ],
  },
  {
    heading: "How we use it",
    body: [
      [
        "To reply to you, schedule and hold meetings, and follow up on a form you submitted.",
        "To send the newsletter you subscribed to. Every issue has an unsubscribe link.",
        "To understand how the site is used and improve it.",
        "To understand which companies are interested in our services and decide who to reach out to.",
        "To keep the site secure and meet legal obligations.",
      ],
      "We do not sell your personal information.",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "We share personal information only with service providers that help us run the site and our business, each under its own privacy policy:",
      [
        "Vercel, which hosts the site.",
        "beehiiv, which sends our newsletter.",
        "Calendly, which handles meeting bookings.",
        "LinkedIn, which hosts our ads and lead forms.",
        "Microsoft Clarity, which records how visitors use the site (heatmaps and session replays).",
        "RB2B, which identifies business visitors.",
      ],
      "We may also disclose information if the law requires it, or as part of a merger or sale of the business.",
    ],
  },
  {
    heading: "Cookies",
    body: [
      "The site and the tools above use cookies and similar technologies to remember your browser and measure use of the site. You can block or delete cookies in your browser settings; some parts of the site may not work as well without them. The site does not respond to Do Not Track signals.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "We keep personal information for as long as we need it for the purposes above, for example while you stay subscribed or while we are in conversation with you, and then delete it unless the law requires us to keep it.",
    ],
  },
  {
    heading: "Your choices and rights",
    body: [
      `You can unsubscribe from the newsletter at any time. You can also ask us to tell you what personal information we hold about you, correct it, delete it, or stop using it for marketing, by emailing ${CONTACT}. Depending on where you live, including the European Union, the United Kingdom and California, you may have further rights under local law, such as data portability and the right to complain to a data protection authority. We will not treat you differently for using these rights.`,
    ],
  },
  {
    heading: "Security",
    body: [
      "We use reasonable measures to protect personal information. No method of sending or storing data over the internet is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "Children",
    body: [
      "The site is meant for business professionals and is not directed to anyone under 18. We do not knowingly collect information from children.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "We will post any changes on this page and update the date at the top.",
    ],
  },
  {
    heading: "Contact",
    body: [`Questions about this policy or your information: ${CONTACT}.`],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white pb-20 pt-32 lg:pt-40">
        <div className="mx-auto max-w-[780px] px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-red)]">
            Legal
          </p>
          <h1 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] tracking-tight text-[var(--dark-graphite)]">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-[var(--graphite)]">
            Last updated {UPDATED}
          </p>

          <div className="mt-12 space-y-10">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-xl font-bold text-[var(--dark-graphite)]">
                  {s.heading}
                </h2>
                <div className="mt-3 space-y-3">
                  {s.body.map((part, i) =>
                    Array.isArray(part) ? (
                      <ul
                        key={i}
                        className="list-disc space-y-2 pl-6 text-base leading-relaxed text-[var(--graphite)]"
                      >
                        {part.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p
                        key={i}
                        className="text-base leading-relaxed text-[var(--graphite)]"
                      >
                        {part}
                      </p>
                    ),
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
