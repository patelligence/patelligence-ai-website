"use client";

import { motion } from "framer-motion";
import {
  AlarmClock,
  Clock,
  FileWarning,
  MessageSquareWarning,
  PhoneOff,
  Repeat,
  TrendingDown,
  Users,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const PROBLEMS = [
  {
    icon: PhoneOff,
    title: "Missed calls",
    detail: "Every missed call is a missed customer — and most never call back.",
  },
  {
    icon: Clock,
    title: "Slow lead follow-up",
    detail: "Replies that take hours kill conversion. Speed is the new feature.",
  },
  {
    icon: AlarmClock,
    title: "Manual scheduling",
    detail: "Back-and-forth booking eats up admin hours every single week.",
  },
  {
    icon: Repeat,
    title: "Repetitive FAQs",
    detail: "Your team keeps answering the same five questions over and over.",
  },
  {
    icon: FileWarning,
    title: "Disorganized intake",
    detail: "Forms, emails, and DMs scattered across tools nobody owns.",
  },
  {
    icon: TrendingDown,
    title: "Lost revenue",
    detail: "Slow response times silently drain pipeline you already paid for.",
  },
  {
    icon: Users,
    title: "Overworked staff",
    detail: "Your best people stuck on tasks software should handle.",
  },
  {
    icon: MessageSquareWarning,
    title: "Inconsistent follow-through",
    detail: "Reviews, reminders, and check-ins fall through the cracks.",
  },
];

export function ProblemSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="The problem"
          title="Most SMBs aren't short on customers — they're short on systems."
          description="The work itself is fine. It's the admin around the work that quietly costs you time, leads, and revenue every week."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="glass-strong group rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-white/20"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.05] text-brand-electric ring-1 ring-inset ring-white/10 transition-colors group-hover:bg-brand/15 group-hover:text-brand-electric">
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
    </section>
  );
}
