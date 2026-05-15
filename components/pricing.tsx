"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import type { PricingTier } from "@/types";

const TIERS: PricingTier[] = [
  {
    name: "Starter Automation",
    price: "$497 setup",
    cadence: "+ $199 / month",
    tagline: "For small businesses that need one core workflow.",
    features: [
      "1 automation workflow",
      "Basic intake form",
      "Email or SMS follow-up",
      "Monthly optimization check",
      "Basic reporting",
    ],
    cta: "Start With This Plan",
  },
  {
    name: "Growth Systems",
    price: "$1,500 setup",
    cadence: "+ $499 / month",
    tagline: "For growing SMBs that need multiple workflows.",
    features: [
      "3 automation workflows",
      "AI chatbot assistant",
      "Lead capture system",
      "Scheduling support",
      "Review automation",
      "CRM pipeline setup",
      "Monthly performance report",
    ],
    highlighted: true,
    cta: "Start With This Plan",
  },
  {
    name: "Custom AI Operations",
    price: "Custom",
    tagline: "For businesses that want a full AI operations layer.",
    features: [
      "Custom workflow strategy",
      "Multi-step automations",
      "CRM integrations",
      "AI support assistant",
      "Staff workflow documentation",
      "Advanced reporting",
      "Ongoing optimization",
    ],
    cta: "Start With This Plan",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Service tiers"
          title="Pick the level of automation that matches your business."
          description="Transparent pricing. No long-term contracts. Cancel anytime — though most clients expand within 90 days."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={
                "relative flex flex-col rounded-2xl p-7 transition-all " +
                (tier.highlighted
                  ? "border border-brand/40 bg-gradient-to-b from-brand/15 via-white/[0.04] to-white/[0.02] shadow-[0_0_60px_-20px_rgba(0,194,255,0.45)]"
                  : "glass-strong hover:-translate-y-0.5 hover:border-white/20")
              }
            >
              {tier.highlighted ? (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-glow">
                  <Sparkles className="h-3 w-3" />
                  Most popular
                </span>
              ) : null}

              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {tier.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{tier.tagline}</p>
              </div>

              <div className="mt-6">
                <p className="text-3xl font-semibold gradient-text">
                  {tier.price}
                </p>
                {tier.cadence ? (
                  <p className="mt-1 text-sm text-muted">{tier.cadence}</p>
                ) : (
                  <p className="mt-1 text-sm text-muted">Tailored to scope</p>
                )}
              </div>

              <ul className="mt-6 space-y-3">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-foreground/85"
                  >
                    <span
                      className={
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full " +
                        (tier.highlighted
                          ? "bg-brand-gradient text-white"
                          : "bg-white/[0.05] text-brand-electric ring-1 ring-inset ring-white/10")
                      }
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  asChild
                  variant={tier.highlighted ? "primary" : "secondary"}
                  className="w-full"
                  size="lg"
                >
                  <Link href="#audit">{tier.cta}</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-muted">
          All plans include onboarding, ongoing support, and pause-anytime
          flexibility.
        </p>
      </div>
    </section>
  );
}
