import { NextResponse } from "next/server";
import { getRuleBasedReply } from "@/lib/chatbot-rules";

export const runtime = "edge";

type IncomingMessage = { role: "user" | "assistant"; content: string };

type ChatBody = {
  messages: IncomingMessage[];
};

export async function POST(req: Request) {
  let body: ChatBody;
  try {
    body = (await req.json()) as ChatBody;
  } catch {
    return NextResponse.json({ reply: "Invalid request." }, { status: 400 });
  }

  const lastUser = [...(body.messages ?? [])]
    .reverse()
    .find((m) => m.role === "user");

  if (!lastUser?.content) {
    return NextResponse.json({
      reply:
        "Tell me a bit about your business and what you're trying to automate.",
    });
  }

  // ──────────────────────────────────────────────────────────────────────────
  // Optional: real OpenAI-powered responses.
  //
  // 1. Add OPENAI_API_KEY to .env.local (see .env.example).
  // 2. Uncomment the block below.
  // 3. (Optional) `npm install openai` if you prefer the official SDK over fetch.
  //
  // const apiKey = process.env.OPENAI_API_KEY;
  // if (apiKey) {
  //   const completion = await fetch("https://api.openai.com/v1/chat/completions", {
  //     method: "POST",
  //     headers: {
  //       "Content-Type": "application/json",
  //       Authorization: `Bearer ${apiKey}`,
  //     },
  //     body: JSON.stringify({
  //       model: "gpt-4o-mini",
  //       messages: [
  //         {
  //           role: "system",
  //           content:
  //             "You are the Patelligence AI assistant. Help SMB owners " +
  //             "understand our services, recommend a tier, and book a free " +
  //             "workflow audit. Keep replies short, practical, and friendly.",
  //         },
  //         ...body.messages,
  //       ],
  //       temperature: 0.4,
  //     }),
  //   });
  //   const data = await completion.json();
  //   const reply = data?.choices?.[0]?.message?.content?.trim();
  //   if (reply) return NextResponse.json({ reply });
  // }
  // ──────────────────────────────────────────────────────────────────────────

  const reply = getRuleBasedReply(lastUser.content);
  return NextResponse.json({ reply });
}
