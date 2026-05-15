import { z } from "zod";

export const businessTypes = [
  "Gym / Fitness Studio",
  "Veterinary Clinic",
  "Contractor / Trades",
  "Med Spa / Wellness",
  "Restaurant / Hospitality",
  "Real Estate Team",
  "Insurance Agency",
  "Local Retail",
  "Professional Services",
  "Other",
] as const;

export const biggestProblems = [
  "Missed calls and slow response time",
  "Manual scheduling and booking",
  "Lead follow-up falls through the cracks",
  "Repetitive customer questions",
  "Disorganized intake process",
  "Not enough reviews",
  "Disconnected tools / no CRM",
  "Other",
] as const;

export const intakeFormSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  businessName: z.string().min(2, "Please enter your business name"),
  businessType: z.enum(businessTypes, {
    errorMap: () => ({ message: "Please select your business type" }),
  }),
  websiteUrl: z
    .string()
    .url("Enter a valid URL (include https://)")
    .optional()
    .or(z.literal("")),
  biggestProblem: z.enum(biggestProblems, {
    errorMap: () => ({ message: "Please select your biggest problem" }),
  }),
  monthlyLeads: z.string().min(1, "Please give a rough estimate"),
  currentTools: z.string().optional().or(z.literal("")),
  message: z
    .string()
    .max(1500, "Please keep this under 1500 characters")
    .optional()
    .or(z.literal("")),
});

export type IntakeFormValues = z.infer<typeof intakeFormSchema>;
