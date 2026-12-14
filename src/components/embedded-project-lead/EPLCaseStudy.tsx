"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const results = [
  "Manual reporting replaced with centralized dashboards and structured updates",
  "Executive visibility across 20+ initiatives, with status, risks and capacity",
  "Consistent execution across Salesforce, AI and operational projects",
  "A business case that grew the Business Operations team",
];

export default function EPLCaseStudy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative bg-[var(--off-white)] py-20 lg:py-28">
      <div ref={ref} className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-red)]"
            >
              Case Study
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-6 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-tight text-[var(--dark-graphite)]"
            >
              20+ initiatives, one view leadership could read.
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 h-[2px] w-16 origin-left bg-[var(--brand-red)] opacity-40"
            />
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 text-base leading-relaxed text-[var(--graphite)]"
            >
              A vertical SaaS and fintech company with 600+ employees had 20+
              initiatives in flight across Salesforce, AI and customer
              operations, manual reporting on every one, and leadership asking
              for status. We embedded a project lead in Business Operations.
            </motion.p>
            <motion.a
              href="/case-study/operational-visibility"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-red)]"
            >
              Read the case study
              <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </motion.a>
          </div>

          <div className="space-y-4">
            {results.map((result, i) => (
              <motion.div
                key={result}
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                className="group flex items-start gap-4 rounded-2xl border border-[var(--light-gray)] bg-white p-6 transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-red)]/10 transition-colors duration-300 group-hover:bg-[var(--brand-red)]/15">
                  <svg className="h-4 w-4 text-[var(--brand-red)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <p className="text-base leading-relaxed text-[var(--dark-graphite)]">
                  {result}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
