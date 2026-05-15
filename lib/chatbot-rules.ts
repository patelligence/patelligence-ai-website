/**
 * Local rule-based responder for the Patelligence Assistant.
 * This is intentionally simple so the chatbot is useful out of the box,
 * even when no OPENAI_API_KEY is configured.
 *
 * Replace `getRuleBasedReply` with a real LLM call once you wire up
 * an API key (see app/api/chat/route.ts).
 */

type Rule = {
  match: RegExp;
  reply: string;
};

const RULES: Rule[] = [
  {
    match: /(price|pricing|cost|how much|tier|plan)/i,
    reply:
      "We offer three tiers:\n\n• Starter Automation — $497 setup + $199/mo (one core workflow)\n• Growth Systems — $1,500 setup + $499/mo (multiple workflows + chatbot)\n• Custom AI Operations — custom pricing for full AI ops\n\nWant me to point you to a tier that fits your business?",
  },
  {
    match: /(missed call|phone|calls|voicemail)/i,
    reply:
      "Missed call recovery is one of our most-loved workflows. When a call is missed, we automatically text the caller within seconds, qualify them, and book or route them. Most clients see a 20–40% lift in recovered leads in the first month.",
  },
  {
    match: /(book|appointment|schedule|scheduling|calendar)/i,
    reply:
      "We can fully automate scheduling — intake → qualification → calendar booking → reminders → no-show recovery. Works with Google Calendar, Calendly, Acuity, and most CRMs.",
  },
  {
    match: /(lead|follow.?up|nurture)/i,
    reply:
      "Our lead follow-up systems handle the first 7–14 day sequence automatically across SMS and email, then hand warm leads to your team. The Growth Systems tier is the most popular for this.",
  },
  {
    match: /(chatbot|assistant|chat|faq|support)/i,
    reply:
      "Yes — we build branded AI assistants that answer FAQs, qualify visitors, capture leads, and book appointments. They live on your website and can connect to your CRM.",
  },
  {
    match: /(review|reputation|google review)/i,
    reply:
      "Review automation sends a polite request right after a job, visit, or purchase. Happy customers go straight to Google, unhappy ones get routed to you privately first.",
  },
  {
    match: /(crm|hubspot|gohighlevel|ghl|pipeline|airtable|salesforce)/i,
    reply:
      "We integrate with most CRMs — HubSpot, GoHighLevel, Pipedrive, Salesforce, Airtable, and custom setups. We can also build a lightweight pipeline if you don't have one yet.",
  },
  {
    match: /(audit|free|consult|book a call|demo)/i,
    reply:
      "You can book a free workflow audit using the form on this page — scroll to ‘Free AI Workflow Audit’. We'll map your top 3 automation opportunities within 48 hours.",
  },
  {
    match: /(industries|who do you work with|do you work with)/i,
    reply:
      "We work with SMBs across gyms, vet clinics, contractors, med spas, restaurants, real estate teams, insurance agencies, and local retail. The patterns translate well across service businesses.",
  },
  {
    match: /(hi|hello|hey|sup|yo)\b/i,
    reply:
      "Hey! Tell me a bit about your business — industry and the most repetitive task eating your team's time — and I'll suggest where to start.",
  },
  {
    match: /(thanks|thank you|appreciate)/i,
    reply: "Anytime. Want me to recommend a tier based on what you've shared?",
  },
];

const FALLBACK =
  "Good question — I can help with services, pricing, workflow examples, or booking a free audit. What part of your operations is taking the most time right now?";

export function getRuleBasedReply(userMessage: string): string {
  const trimmed = userMessage.trim();
  if (!trimmed) return FALLBACK;

  for (const rule of RULES) {
    if (rule.match.test(trimmed)) {
      return rule.reply;
    }
  }
  return FALLBACK;
}

export const ASSISTANT_GREETING =
  "Hi, I'm the Patelligence AI assistant. Tell me what type of business you run and what repetitive task you want to automate.";
