"use client";

import { motion } from "framer-motion";
import {
  Bot,
  CalendarCheck,
  ClipboardList,
  GitBranch,
  MessageCircle,
  PhoneIncoming,
  Star,
  Workflow,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Service } from "@/types";

const SERVICES: Service[] = [
  {
    title: "AI Workflow Automation",
    description:
      "Map repetitive operations into reliable AI-powered workflows that just run.",
    example:
      "New lead → enrich → score → assign → first SMS in 60 seconds.",
    icon: Workflow,
  },
  {
    title: "Scheduling Automation",
    description:
      "End-to-end booking with reminders, reschedules, and no-show recovery.",
    example:
      "Inbound inquiry → calendar slot → SMS reminder → automatic rebook.",
    icon: CalendarCheck,
  },
  {
    title: "Intake Form Automation",
    description:
      "Smart intake forms that route, qualify, and trigger downstream actions.",
    example:
      "Online form → CRM record → ops Slack alert → tailored welcome email.",
    icon: ClipboardList,
  },
  {
    title: "Missed Call Text-Back",
    description:
      "Recover every missed call with an instant, branded SMS within seconds.",
    example:
      "Missed call → auto-text in 8s → AI qualifies → books or escalates.",
    icon: PhoneIncoming,
  },
  {
    title: "Lead Follow-Up Systems",
    description:
      "7–14 day multi-channel sequences that warm leads up so closers can close.",
    example:
      "Cold lead → SMS Day 1 → email Day 3 → call task Day 5 → nurture loop.",
    icon: GitBranch,
  },
  {
    title: "AI Chatbot / Customer Support",
    description:
      "Branded AI assistant that answers FAQs, qualifies, and books on your site.",
    example:
      "Visitor asks about pricing → AI explains tiers → captures lead → books.",
    icon: Bot,
  },
  {
    title: "Review Request Automation",
    description:
      "Trigger Google review requests at the perfect moment after each job.",
    example:
      "Job marked complete → SMS request 2h later → 5★ → Google → 1–4★ → ops.",
    icon: Star,
  },
  {
    title: "CRM & Pipeline Automation",
    description:
      "Connect your stack so data flows automatically across every system.",
    example:
      "Form fill → HubSpot → calendar → Slack → reporting dashboard.",
    icon: MessageCircle,
  },
];

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title="Practical AI workflows your business can actually use."
          description="Eight focused services that take real operational pain off your team — built to be live in days, not months."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              className="group relative"
            >
              <div className="absolute -inset-px rounded-2xl bg-brand-gradient/0 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
              <div className="glass-strong relative flex h-full flex-col rounded-2xl p-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-white/20">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand-electric ring-1 ring-inset ring-brand/30 transition-all group-hover:bg-brand/20 group-hover:shadow-glow">
                  <service.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-5 rounded-lg border border-border bg-white/[0.02] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-muted">
                    Example
                  </p>
                  <p className="mt-1 text-xs text-foreground/85 leading-relaxed">
                    {service.example}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
