"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    when: "Week 1",
    title: "The charter.",
    body: "Scope, owners, milestones and the status view agreed with your leadership.",
  },
  {
    number: "02",
    when: "Weeks 2 to 4",
    title: "The plan runs.",
    body: "Weekly status your executives read without asking. Risks named early.",
  },
  {
    number: "03",
    when: "Through go-live",
    title: "One plan.",
    body: "Vendors, internal teams and customers kept on one plan.",
  },
  {
    number: "04",
    when: "Handover",
    title: "It stays with you.",
    body: "Documentation, dashboards and the playbook transferred to your hire or your team.",
  },
];

export default function EPLSteps() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div ref={ref} className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-red)]">
            The Project
          </p>
          <h2 className="mt-6 text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[var(--dark-graphite)]">
            One initiative, one owner,
            <br />
            a defined end.
          </h2>
        </motion.div>

        <div className="relative mt-14">
          {/* Connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute left-0 right-0 top-5 hidden h-[2px] origin-left bg-[var(--brand-red)]/20 md:block"
          />
          <div className="grid gap-10 md:grid-cols-4 md:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
                className="relative"
              >
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--dark-graphite)] text-sm font-bold text-white">
                  {step.number}
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--brand-red)]">
                  {step.when}
                </p>
                <h3 className="mt-2 text-base font-bold text-[var(--dark-graphite)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--graphite)]">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-14 border-t border-[var(--light-gray)] pt-6 text-base text-[var(--graphite)]"
        >
          Projects run one to five months. Salesforce, Agentforce, HubSpot and
          the systems around them are familiar ground.
        </motion.p>
      </div>
    </section>
  );
}
