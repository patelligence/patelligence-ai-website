"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  intakeFormSchema,
  businessTypes,
  biggestProblems,
  type IntakeFormValues,
} from "@/lib/validations";

const DEFAULT_VALUES: IntakeFormValues = {
  fullName: "",
  email: "",
  phone: "",
  businessName: "",
  businessType: "" as IntakeFormValues["businessType"],
  websiteUrl: "",
  biggestProblem: "" as IntakeFormValues["biggestProblem"],
  monthlyLeads: "",
  currentTools: "",
  message: "",
};

export function IntakeForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<IntakeFormValues>({
    resolver: zodResolver(intakeFormSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  });

  const onSubmit = async (values: IntakeFormValues) => {
    // TODO: replace with Supabase / HubSpot / Airtable / email automation.
    //   - Supabase: const { error } = await supabase.from("audit_requests").insert(values)
    //   - HubSpot/Airtable: POST to a server route that proxies to their API
    //   - Email automation: POST to /api/lead and forward via Resend, Postmark, etc.
    console.log("[intake-form] submission:", values);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitted(true);
    reset(DEFAULT_VALUES);
  };

  return (
    <section id="audit" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Free workflow audit"
          title="Tell us about your business — we'll map your top automation wins."
          description="Within 48 hours we'll send back the 3 highest-leverage workflows for your operation. No pitch, no pressure."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto mt-14 max-w-3xl"
        >
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-brand-gradient/15 blur-3xl" />
          <div className="glass-strong rounded-3xl p-6 sm:p-10 shadow-card">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-4 py-12 text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-gradient shadow-glow">
                    <CheckCircle2 className="h-7 w-7 text-white" />
                  </span>
                  <h3 className="text-2xl font-semibold gradient-text">
                    Thanks — your workflow audit request has been received.
                  </h3>
                  <p className="max-w-md text-sm text-muted">
                    We&apos;ll review your responses and email you within 48
                    hours with your custom automation map.
                  </p>
                  <Button
                    variant="secondary"
                    onClick={() => setSubmitted(false)}
                  >
                    Submit another
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="grid gap-5 sm:grid-cols-2"
                  noValidate
                >
                  <Field
                    label="Full name"
                    htmlFor="fullName"
                    error={errors.fullName?.message}
                  >
                    <Input
                      id="fullName"
                      placeholder="Alex Patel"
                      autoComplete="name"
                      aria-invalid={!!errors.fullName}
                      {...register("fullName")}
                    />
                  </Field>

                  <Field
                    label="Email"
                    htmlFor="email"
                    error={errors.email?.message}
                  >
                    <Input
                      id="email"
                      type="email"
                      placeholder="alex@business.com"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      {...register("email")}
                    />
                  </Field>

                  <Field
                    label="Phone"
                    htmlFor="phone"
                    error={errors.phone?.message}
                  >
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      autoComplete="tel"
                      aria-invalid={!!errors.phone}
                      {...register("phone")}
                    />
                  </Field>

                  <Field
                    label="Business name"
                    htmlFor="businessName"
                    error={errors.businessName?.message}
                  >
                    <Input
                      id="businessName"
                      placeholder="Patel Fitness Co."
                      autoComplete="organization"
                      aria-invalid={!!errors.businessName}
                      {...register("businessName")}
                    />
                  </Field>

                  <Field
                    label="Business type"
                    htmlFor="businessType"
                    error={errors.businessType?.message}
                  >
                    <Controller
                      control={control}
                      name="businessType"
                      render={({ field }) => (
                        <Select
                          value={field.value || undefined}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger
                            id="businessType"
                            aria-invalid={!!errors.businessType}
                          >
                            <SelectValue placeholder="Select your industry" />
                          </SelectTrigger>
                          <SelectContent>
                            {businessTypes.map((t) => (
                              <SelectItem key={t} value={t}>
                                {t}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </Field>

                  <Field
                    label="Website URL"
                    htmlFor="websiteUrl"
                    error={errors.websiteUrl?.message}
                    optional
                  >
                    <Input
                      id="websiteUrl"
                      type="url"
                      placeholder="https://yourbusiness.com"
                      autoComplete="url"
                      aria-invalid={!!errors.websiteUrl}
                      {...register("websiteUrl")}
                    />
                  </Field>

                  <Field
                    label="Biggest current problem"
                    htmlFor="biggestProblem"
                    error={errors.biggestProblem?.message}
                    className="sm:col-span-2"
                  >
                    <Controller
                      control={control}
                      name="biggestProblem"
                      render={({ field }) => (
                        <Select
                          value={field.value || undefined}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger
                            id="biggestProblem"
                            aria-invalid={!!errors.biggestProblem}
                          >
                            <SelectValue placeholder="What's costing you the most time?" />
                          </SelectTrigger>
                          <SelectContent>
                            {biggestProblems.map((p) => (
                              <SelectItem key={p} value={p}>
                                {p}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </Field>

                  <Field
                    label="Estimated monthly leads"
                    htmlFor="monthlyLeads"
                    error={errors.monthlyLeads?.message}
                  >
                    <Input
                      id="monthlyLeads"
                      placeholder="e.g. 50–100"
                      aria-invalid={!!errors.monthlyLeads}
                      {...register("monthlyLeads")}
                    />
                  </Field>

                  <Field
                    label="Current tools / CRM"
                    htmlFor="currentTools"
                    error={errors.currentTools?.message}
                    optional
                  >
                    <Input
                      id="currentTools"
                      placeholder="HubSpot, Calendly, GHL…"
                      aria-invalid={!!errors.currentTools}
                      {...register("currentTools")}
                    />
                  </Field>

                  <Field
                    label="Anything else we should know?"
                    htmlFor="message"
                    error={errors.message?.message}
                    className="sm:col-span-2"
                    optional
                  >
                    <Textarea
                      id="message"
                      placeholder="Tell us about your goals, current bottlenecks, or what you've tried."
                      aria-invalid={!!errors.message}
                      {...register("message")}
                    />
                  </Field>

                  <div className="sm:col-span-2 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-muted">
                      We respect your inbox. No spam, ever.
                    </p>
                    <Button type="submit" size="lg" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting…
                        </>
                      ) : (
                        <>
                          Request my audit
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  error,
  optional,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={"flex flex-col gap-2 " + (className ?? "")}>
      <div className="flex items-baseline justify-between">
        <Label htmlFor={htmlFor}>{label}</Label>
        {optional ? (
          <span className="text-[10px] uppercase tracking-wider text-muted/70">
            Optional
          </span>
        ) : null}
      </div>
      {children}
      {error ? (
        <p className="text-xs text-red-400" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
