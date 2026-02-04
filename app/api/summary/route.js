import { connectDB } from "@/lib/db";
import Message from "@/models/Message";
import { openai } from "@/lib/openai";

export async function POST() {
  await connectDB();

  // ✅ If OpenAI key/quota not available
  if (!openai) {
    return Response.json({
      summary:
        "AI Summary unavailable because OpenAI quota/billing is not enabled.",
    });
  }

  const messages = await Message.find().sort({ createdAt: 1 });

  const convo = messages
    .map((m) => `${m.role}: ${m.originalText}`)
    .join("\n");

  const prompt = `
Summarize this doctor-patient conversation.
Highlight symptoms, diagnosis, medications, and follow-up steps:

${convo}
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return Response.json({
    summary: completion.choices[0].message.content,
  });
}
