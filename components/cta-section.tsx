"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-brand/15 via-white/[0.04] to-white/[0.02] p-10 sm:p-16 text-center shadow-[0_0_80px_-20px_rgba(0,194,255,0.4)]"
        >
          <div aria-hidden className="absolute inset-0 grid-bg opacity-50" />
          <div
            aria-hidden
            className="absolute -top-32 left-1/2 h-72 w-[120%] -translate-x-1/2 rounded-full bg-brand-gradient/30 blur-3xl"
          />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
            <span className="eyebrow">
              <Sparkles className="h-3 w-3 text-brand-electric" />
              Ready when you are
            </span>
            <h2 className="text-3xl font-semibold tracking-tight gradient-text sm:text-4xl md:text-5xl">
              Ready to reduce admin work and respond faster?
            </h2>
            <p className="text-base text-muted sm:text-lg max-w-xl">
              Get a free, no-pressure workflow audit. We&apos;ll send back your
              top 3 automation opportunities within 48 hours.
            </p>
            <Button asChild size="lg" className="mt-2">
              <Link href="#audit">
                Book Your Free Workflow Audit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
