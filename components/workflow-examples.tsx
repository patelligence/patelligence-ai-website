"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CalendarClock,
  ClipboardList,
  HelpCircle,
  PhoneIncoming,
  Star,
  TrendingUp,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import type { WorkflowExample } from "@/types";

const WORKFLOWS: WorkflowExample[] = [
  {
    name: "Missed Call Recovery",
    icon: PhoneIncoming,
    trigger: "Inbound call goes unanswered",
    aiAction:
      "AI sends a branded SMS within 8s, qualifies the caller, and offers to book.",
    result: "Recover 20–40% of missed leads automatically.",
    hoursSaved: "~5 hrs / wk",
  },
  {
    name: "Lead Follow-Up",
    icon: TrendingUp,
    trigger: "New lead from form, ad, or call",
    aiAction:
      "Multi-touch SMS + email cadence over 7–14 days, paused on reply.",
    result: "2–3x more booked calls from the same ad spend.",
    hoursSaved: "~6 hrs / wk",
  },
  {
    name: "Appointment Reminders",
    icon: CalendarClock,
    trigger: "Booking confirmed in calendar",
    aiAction:
      "AI sends 24h + 1h SMS reminders with one-tap confirm or reschedule.",
    result: "30–50% reduction in no-shows.",
    hoursSaved: "~3 hrs / wk",
  },
  {
    name: "Intake Form Routing",
    icon: ClipboardList,
    trigger: "Web form or quote request submitted",
    aiAction:
      "Form is parsed, scored, routed to the right rep, and logged in CRM.",
    result: "Zero missed intakes. Faster first response.",
    hoursSaved: "~4 hrs / wk",
  },
  {
    name: "Review Request",
    icon: Star,
    trigger: "Job, visit, or order marked complete",
    aiAction:
      "AI texts a polite request — 5★ go to Google, lower scores route to ops.",
    result: "Steady review growth without nagging customers.",
    hoursSaved: "~2 hrs / wk",
  },
  {
    name: "FAQ Assistant",
    icon: HelpCircle,
    trigger: "Visitor asks a question on your site",
    aiAction:
      "Branded AI assistant answers, qualifies, and books — escalates when needed.",
    result: "Capture leads after-hours and reduce inbound load.",
    hoursSaved: "~7 hrs / wk",
  },
];

export function WorkflowExamples() {
  return (
    <section id="workflows" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Workflow examples"
          title="See exactly what gets automated."
          description="Each workflow is a real, deployed pattern — not a demo. Here's the trigger, the AI action, and the business result."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {WORKFLOWS.map((w, i) => (
            <motion.article
              key={w.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 2) * 0.08 }}
              className="glass-strong group rounded-2xl p-6 transition-all hover:-translate-y-0.5 hover:border-white/20"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient/20 text-brand-electric ring-1 ring-inset ring-brand/30 transition-all group-hover:shadow-glow">
                    <w.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">
                    {w.name}
                  </h3>
                </div>
                <span className="shrink-0 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs text-brand-electric">
                  {w.hoursSaved}
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <Step label="Trigger" value={w.trigger} />
                <Step label="AI action" value={w.aiAction} accent />
                <Step label="Result" value={w.result} />
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-muted">
          <Bot className="h-4 w-4 text-brand-electric" />
          Each automation typically pays for itself in the first 30 days.
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </section>
  );
}

function Step({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={
        "rounded-xl border p-3 " +
        (accent
          ? "border-brand/30 bg-brand/10"
          : "border-border bg-white/[0.02]")
      }
    >
      <p className="text-[10px] uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-1 text-xs text-foreground/90 leading-relaxed">{value}</p>
    </div>
  );
}
