"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Dumbbell,
  HardHat,
  Home,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Industry } from "@/types";

const INDUSTRIES: Industry[] = [
  { name: "Gyms & Fitness Studios", icon: Dumbbell },
  { name: "Veterinary Clinics", icon: PawPrint },
  { name: "Contractors & Trades", icon: HardHat },
  { name: "Med Spas & Wellness", icon: Sparkles },
  { name: "Restaurants & Hospitality", icon: UtensilsCrossed },
  { name: "Real Estate Teams", icon: Home },
  { name: "Insurance Agencies", icon: ShieldCheck },
  { name: "Local Retail", icon: Store },
  { name: "Professional Services", icon: Building2 },
];

export function Industries() {
  return (
    <section id="industries" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Who we serve"
          title="Built for service-based SMBs that move fast."
          description="The patterns translate across industries — anywhere customers call, book, intake, follow up, and review."
        />

        <div className="mt-14 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: (i % 3) * 0.05 }}
              className="group glass-strong flex items-center gap-4 rounded-2xl p-5 transition-all hover:border-white/20 hover:bg-white/[0.07]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand-electric ring-1 ring-inset ring-brand/30 transition-all group-hover:shadow-glow">
                <industry.icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-medium text-foreground">
                {industry.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
