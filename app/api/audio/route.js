import { connectDB } from "@/lib/db";
import Message from "@/models/Message";
import cloudinary from "@/lib/cloudinary";

export async function POST(req) {
  await connectDB();

  const formData = await req.formData();
  const file = formData.get("file");

  if (!file) {
    return Response.json({ error: "No audio file found" });
  }

  // Convert to Buffer
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Upload to Cloudinary
  const uploadResult = await new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        { resource_type: "video", folder: "doctor-audio" },
        (err, result) => {
          if (err) reject(err);
          resolve(result);
        }
      )
      .end(buffer);
  });

  // Save message in MongoDB
  const msg = await Message.create({
    role: "patient",
    audioUrl: uploadResult.secure_url,
  });

  return Response.json(msg);
}
