"use client";

import { motion } from "framer-motion";
import { BadgeCheck, BarChart3, Layers, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const PILLARS = [
  {
    icon: Layers,
    title: "Practical, not flashy",
    detail:
      "We ship workflows that survive contact with real customers, not slide decks.",
  },
  {
    icon: BarChart3,
    title: "Measurable outcomes",
    detail:
      "Every automation has a metric: hours saved, leads recovered, response time.",
  },
  {
    icon: ShieldCheck,
    title: "Audit-grade rigor",
    detail:
      "Built with a process-improvement mindset — controlled, documented, repeatable.",
  },
  {
    icon: BadgeCheck,
    title: "Founder-led delivery",
    detail:
      "You work with the people building the system — not handed off to juniors.",
  },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:items-start">
          <div>
            <SectionHeading
              eyebrow="About Patelligence"
              title="From messy operations to intelligent systems."
              align="left"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 space-y-5 text-base text-muted leading-relaxed"
            >
              <p>
                Patelligence AI was created to help businesses turn messy
                operations into intelligent systems. With a background in
                technology audit, consulting, and process improvement, we focus
                on practical AI solutions that create measurable business
                value.
              </p>
              <p>
                We don&apos;t sell AI for its own sake. We sell back the hours
                your team is losing to admin work, the leads that fall through
                the cracks, and the customer experience your business deserves.
              </p>
              <p>
                Every engagement starts with a free workflow audit — a focused
                look at where AI can actually move the needle for your
                operation.
              </p>
            </motion.div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="glass-strong rounded-2xl p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand-electric ring-1 ring-inset ring-brand/30">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">
                  {p.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
