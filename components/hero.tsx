"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MessageSquare,
  PhoneCall,
  Star,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const FEED_ITEMS = [
  {
    icon: UserPlus,
    title: "Lead captured",
    detail: "Sarah M. — gym membership inquiry",
    time: "Just now",
    accent: "from-brand to-brand-electric",
  },
  {
    icon: CheckCircle2,
    title: "Intake submitted",
    detail: "New client form — auto-routed to ops",
    time: "12s ago",
    accent: "from-emerald-400 to-teal-500",
  },
  {
    icon: MessageSquare,
    title: "AI follow-up sent",
    detail: "SMS sequence triggered for warm leads",
    time: "1m ago",
    accent: "from-brand-electric to-cyan-300",
  },
  {
    icon: Calendar,
    title: "Appointment booked",
    detail: "Tue 3:30 PM — confirmed via SMS",
    time: "3m ago",
    accent: "from-violet-400 to-fuchsia-500",
  },
  {
    icon: Star,
    title: "Review requested",
    detail: "Auto-sent after completed visit",
    time: "5m ago",
    accent: "from-amber-300 to-orange-500",
  },
];

const STATS = [
  { value: "12.4h", label: "saved this week" },
  { value: "38%", label: "faster response" },
  { value: "92%", label: "calls answered" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-36">
      <div aria-hidden className="absolute inset-0 grid-bg" />
      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="eyebrow w-fit"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-electric shadow-[0_0_12px_rgba(0,194,255,0.8)]" />
              AI Workflow Systems for SMBs
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
            >
              <span className="gradient-text">
                AI automation systems for businesses that want to operate{" "}
              </span>
              <span className="brand-text">smarter.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="max-w-xl text-base text-muted sm:text-lg leading-relaxed"
            >
              Patelligence AI helps small and medium-sized businesses reduce
              admin work, respond faster to customers, automate intake, and
              streamline daily operations with practical AI workflows.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <Button asChild size="lg">
                <Link href="#audit">
                  Book a Free Workflow Audit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="#workflows">See Automation Examples</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3"
            >
              {STATS.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <span className="text-xl font-semibold brand-text">
                    {s.value}
                  </span>
                  <span className="text-xs text-muted">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="relative"
    >
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-brand-gradient/20 blur-3xl" />
      <div className="glass-strong rounded-3xl p-4 shadow-card sm:p-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
            </div>
            <span className="ml-3 text-xs text-muted">
              patelligence — operations
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-3 py-1 text-[10px] text-muted">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Live
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 py-5">
          <MetricTile label="Recovered leads" value="48" delta="+12" />
          <MetricTile label="Avg. reply" value="00:38" delta="-22%" />
          <MetricTile label="Hours saved" value="12.4h" delta="this wk" />
        </div>

        <div className="space-y-2.5">
          {FEED_ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.45 + i * 0.12 }}
              className="flex items-center gap-3 rounded-xl border border-border bg-white/[0.025] p-3"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${item.accent} shadow-glow`}
              >
                <item.icon className="h-4 w-4 text-white" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {item.title}
                </p>
                <p className="truncate text-xs text-muted">{item.detail}</p>
              </div>
              <span className="text-[10px] text-muted whitespace-nowrap">
                {item.time}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl border border-brand/30 bg-brand/10 p-3">
          <div className="flex items-center gap-2">
            <PhoneCall className="h-4 w-4 text-brand-electric" />
            <span className="text-xs text-foreground/80">
              Missed call recovery is online
            </span>
          </div>
          <span className="text-[10px] text-muted">99.9% uptime</span>
        </div>
      </div>
    </motion.div>
  );
}

function MetricTile({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-white/[0.025] p-3">
      <p className="text-[10px] uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-1 text-lg font-semibold gradient-text">{value}</p>
      <p className="text-[10px] text-emerald-300">{delta}</p>
    </div>
  );
}
