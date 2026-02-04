import { connectDB } from "@/lib/db";
import Message from "@/models/Message";

export async function GET(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q");

  if (!q) return Response.json([]);

  const results = await Message.find({
    $or: [
      { originalText: { $regex: q, $options: "i" } },
      { translatedText: { $regex: q, $options: "i" } },
    ],
  });

  return Response.json(results);
}
