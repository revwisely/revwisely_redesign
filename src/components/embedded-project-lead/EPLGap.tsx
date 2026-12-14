"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const cards = [
  {
    number: "01",
    title: "One initiative, one lead.",
    body: "A charter, a plan and a status view in the first two weeks.",
  },
  {
    number: "02",
    title: "Runs it, then hands it over.",
    body: "Documentation, dashboards and the playbook stay in your building.",
  },
  {
    number: "03",
    title: "The hire is the best version.",
    body: "When they land, we transfer and step back.",
  },
];

export default function EPLGap() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative overflow-hidden bg-[var(--dark-graphite)] pb-0 pt-20 lg:pt-28">
      <div ref={ref} className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-red)]"
          >
            The Gap
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight text-white"
          >
            The role is posted.
            <br />
            The work is already late.
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 h-[2px] w-16 origin-left bg-[var(--brand-red)] opacity-50"
          />
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 text-base leading-relaxed text-white/60"
          >
            The role is posted, and the rebuild, the Salesforce backlog and the
            status questions keep arriving while the search runs. We fill that
            gap with a senior project lead who runs the build with
            your own teams and vendors, and leaves your hire a running system.
          </motion.p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div
              key={card.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-[var(--brand-red)]/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--brand-red)]/15 text-sm font-bold text-[var(--brand-red)]">
                {card.number}
              </div>
              <h3 className="mt-5 text-lg font-bold leading-snug text-white">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom curve */}
      <div className="relative mt-20 lg:mt-28">
        <svg className="block w-full" viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120V60C240 0 480 0 720 30C960 60 1200 60 1440 30V120H0Z" fill="var(--off-white)" />
        </svg>
      </div>
    </section>
  );
}
