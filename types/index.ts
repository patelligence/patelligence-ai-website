import type { LucideIcon } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  example: string;
  icon: LucideIcon;
};

export type Industry = {
  name: string;
  icon: LucideIcon;
};

export type PricingTier = {
  name: string;
  price: string;
  cadence?: string;
  tagline: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export type WorkflowExample = {
  name: string;
  trigger: string;
  aiAction: string;
  result: string;
  hoursSaved: string;
  icon: LucideIcon;
};

export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
};
