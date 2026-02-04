import { connectDB } from "@/lib/db";
import Message from "@/models/Message";
import { openai } from "@/lib/openai";

// ✅ POST: Send Message + Translate
export async function POST(req) {
  await connectDB();

  const { role, text, targetLang } = await req.json();

  // Default fallback translation
  let translated = "Translation unavailable (OpenAI quota/billing missing).";

  // If OpenAI available → do real translation
  if (openai) {
    const prompt = `Translate this medical message into ${targetLang}:\n"${text}"`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    translated = completion.choices[0].message.content;
  }

  // Save message in DB
  const msg = await Message.create({
    role,
    originalText: text,
    translatedText: translated,
  });

  return Response.json(msg);
}

// ✅ GET: Fetch All Messages
export async function GET() {
  await connectDB();

  const messages = await Message.find().sort({ createdAt: 1 });

  return Response.json(messages);
}
