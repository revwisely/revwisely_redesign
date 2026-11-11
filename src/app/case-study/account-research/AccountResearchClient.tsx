"use client";

import ParticleCanvas from "@/components/ParticleCanvas";
import { openCalendly } from "@/lib/calendly";

const eyebrow =
  "text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-red)]";
const h2 =
  "mt-6 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight text-[var(--dark-graphite)]";
const rule = "mt-6 h-[2px] w-16 bg-[var(--brand-red)] opacity-40";
const body = "mt-8 space-y-5 text-base leading-relaxed text-[var(--graphite)]";

function Quote({ text, by }: { text: string; by: string }) {
  return (
    <figure className="mt-10 border-l-2 border-[var(--brand-red)] pl-6">
      <blockquote className="text-xl font-medium italic leading-relaxed text-[var(--dark-graphite)]">
        &ldquo;{text}&rdquo;
      </blockquote>
      <figcaption className="mt-3 text-xs font-medium uppercase tracking-wider text-[var(--graphite)]/60">
        {by}
      </figcaption>
    </figure>
  );
}

function Cards({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="mt-10 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.title}
          className="rounded-xl border border-[var(--light-gray)] bg-white p-5"
        >
          <div className="text-sm font-semibold text-[var(--dark-graphite)]">
            {item.title}
          </div>
          <div className="mt-1 text-sm leading-relaxed text-[var(--graphite)]">
            {item.text}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AccountResearchClient() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-white pb-20 pt-32 lg:pb-28 lg:pt-40">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_340px] lg:gap-20">
            <div>
              <p className={eyebrow}>Case Study &middot; Quantum Energy</p>
              <h1 className="mt-6 text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--dark-graphite)]">
                Days of Account Research,
                <br className="hidden lg:block" /> Now 15 Minutes
              </h1>
              <div className="mt-8 h-[2px] w-16 bg-[var(--brand-red)] opacity-40" />
              <p className="mt-8 text-lg leading-relaxed text-[var(--graphite)]">
                How Quantum Energy&apos;s sales team turned account research it
                never had time to finish into a sourced account file in minutes.
              </p>
              <Quote
                text="Days."
                by="Monty Hudson, CRO, Quantum Energy, on the time it saves in account prioritization"
              />
            </div>

            <aside className="lg:sticky lg:top-28">
              <div className="rounded-2xl border border-[var(--light-gray)] bg-[var(--off-white)] p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--graphite)]/60">
                  At a Glance
                </p>
                <div className="mt-6 space-y-5">
                  {[
                    { value: "15 min", label: "Per account, down from days" },
                    { value: "Every", label: "Opportunity researched" },
                    { value: "100%", label: "Of claims carry a source" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="border-b border-[var(--light-gray)] pb-4 last:border-0 last:pb-0"
                    >
                      <div className="text-2xl font-bold text-[var(--dark-graphite)]">
                        {item.value}
                      </div>
                      <div className="mt-1 text-xs font-medium uppercase tracking-wider text-[var(--graphite)]/50">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Before */}
      <section className="bg-[var(--off-white)] py-20 lg:py-28">
        <div className="mx-auto max-w-[860px] px-6 lg:px-8">
          <p className={eyebrow}>Before</p>
          <h2 className={h2}>Research That Never Got Finished</h2>
          <div className={rule} />
          <div className={body}>
            <p>
              Like most B2B sales teams, Quantum Energy wins on timing. The
              right account, at the right moment, with the right person. Reach
              all three and the conversation moves. Miss one and the same pitch
              goes nowhere.
            </p>
            <p>
              The information that answers those three questions exists. It is
              scattered across public records, company websites, news and
              LinkedIn, and the name on a record is often not the company that
              makes the decision. Putting it together meant a rep researching by
              hand, one account at a time.
            </p>
            <p>
              No tool, CRM field or role owned that work, so it happened when
              someone had a free afternoon. Most of the time the research never
              got finished, and outreach went wider instead of sharper.
            </p>
          </div>
        </div>
      </section>

      {/* After */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[860px] px-6 lg:px-8">
          <p className={eyebrow}>After</p>
          <h2 className={h2}>A Sourced Account File in 15 Minutes</h2>
          <div className={rule} />
          <div className={body}>
            <p>
              Now a rep names an account in Slack. Ten to fifteen minutes later,
              one file lands in the team&apos;s shared folder with every
              opportunity under that account, where each one stands, and the
              most relevant person to talk to. Every claim links to its source.
            </p>
          </div>
          <Quote
            text="It's like a hit list. Go."
            by="Monty Hudson, Chief Revenue Officer, Quantum Energy"
          />
          <Cards
            items={[
              {
                title: "Research time",
                text: "Days saved in account prioritization, in Monty's estimate.",
              },
              {
                title: "Coverage",
                text: "Every opportunity on an account is researched by default, not a sample.",
              },
              {
                title: "Freshness",
                text: "The file reruns on demand, so it stays current.",
              },
              {
                title: "Onboarding",
                text: "A new seller can run the research on day one.",
              },
            ]}
          />
        </div>
      </section>

      {/* In practice */}
      <section className="bg-[var(--off-white)] py-20 lg:py-28">
        <div className="mx-auto max-w-[860px] px-6 lg:px-8">
          <p className={eyebrow}>In Practice</p>
          <h2 className={h2}>Conversations That Start With Specifics</h2>
          <div className={rule} />
          <div className={body}>
            <p>
              The payoff is biggest inside accounts the team already knows.
              Without the research, the ask to a current customer is generic.
              &ldquo;Do you know anyone else who might be able to use
              this?&rdquo;
            </p>
            <p>
              With the research in hand, the team has done its homework before
              the call. A rep knows where each of the customer&apos;s
              opportunities stands and what is slowing it down, which the person
              on the other end often does not. So instead of opening with a
              request, the rep opens with something useful, speaks to what the
              customer actually needs, and asks for one specific referral.
            </p>
          </div>
          <Quote
            text="It becomes a real meaningful conversation... a more investigative line of questioning than some generalized broad-based questioning. And that's always more effective."
            by="Monty Hudson"
          />
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[860px] px-6 lg:px-8">
          <p className={eyebrow}>How It Works</p>
          <h2 className={h2}>Four Steps, a Source on Every Claim</h2>
          <div className={rule} />
          <Cards
            items={[
              {
                title: "Step 1. Map",
                text: "Name an account in Slack. Every opportunity is found and tied to the company that decides.",
              },
              {
                title: "Step 2. Prioritize",
                text: "Each opportunity is tagged by where it stands, so the team knows which to call now.",
              },
              {
                title: "Step 3. Identify",
                text: "Each opportunity gets the most relevant named contact, with evidence for the title.",
              },
              {
                title: "Step 4. Deliver",
                text: "One enriched file per account lands in the shared folder the team already uses.",
              },
            ]}
          />
          <p className="mt-14 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--graphite)]/60">
            Three rules hold it together
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              {
                title: "Sourced",
                text: "Every claim carries a clickable source or is marked unverified.",
              },
              {
                title: "Spend with purpose",
                text: "Money is spent only on data the team will put to use.",
              },
              {
                title: "Diagnosable",
                text: "Every failure logs its reason, so a quiet run can be diagnosed.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[var(--light-gray)] bg-[var(--off-white)] p-5"
              >
                <div className="text-sm font-semibold text-[var(--dark-graphite)]">
                  {item.title}
                </div>
                <div className="mt-1 text-sm leading-relaxed text-[var(--graphite)]">
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we built it */}
      <section className="bg-[var(--off-white)] py-20 lg:py-28">
        <div className="mx-auto max-w-[860px] px-6 lg:px-8">
          <p className={eyebrow}>How We Built It</p>
          <h2 className={h2}>One Signal at a Time, Supervised First</h2>
          <div className={rule} />
          <div className={body}>
            <p>
              The build shipped one signal at a time, each working before the
              next began. Every capability ran supervised first, and those runs
              became the training data for the autonomous version.
            </p>
            <p>
              The output followed the team. Quantum&apos;s sellers wanted a
              spreadsheet they could work from, so version one&apos;s drafted
              email became one file per account in their own folder. The system
              was handed over with documentation, a runbook and a knowledge
              transfer session.
            </p>
          </div>
          <Quote
            text="You can work smarter or you can work harder. Our team now has the same amount of productivity making a hundred calls that used to take a thousand."
            by="Monty Hudson, Chief Revenue Officer, on what he would tell a fellow CRO"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark relative overflow-hidden py-20 lg:py-28">
        <ParticleCanvas
          particleCount={150}
          enableShapeFormation={true}
          followCursor={false}
          className="z-0"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center lg:px-8">
          <p className={eyebrow}>Built by RevWisely</p>
          <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.15] tracking-tight text-white">
            AI workflows inside
            <br />
            your team&apos;s tools.
          </h2>
          <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-white/60">
            We build AI workflows inside your team&apos;s tools and train your
            people to run them.
          </p>
          <div className="mt-12">
            <button
              onClick={openCalendly}
              className="inline-flex rounded-full bg-white px-10 py-4 text-base font-semibold text-[var(--dark-graphite)] transition-all duration-300 hover:scale-105 hover:bg-gray-100 hover:shadow-2xl"
            >
              Book a Conversation
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
