import { connectDB } from "@/lib/db";
import Message from "@/models/Message";
import { openai } from "@/lib/openai";

export async function POST(req) {
  await connectDB();

  const { role, text, targetLang } = await req.json();

  // Translate using GPT
  const prompt = `Translate this medical message into ${targetLang}:\n"${text}"`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  const translated = completion.choices[0].message.content;

  const msg = await Message.create({
    role,
    originalText: text,
    translatedText: translated,
  });

  return Response.json(msg);
}

export async function GET() {
  await connectDB();

  const messages = await Message.find().sort({ createdAt: 1 });

  return Response.json(messages);
}
