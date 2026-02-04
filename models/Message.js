import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
  role: String,
  originalText: String,
  translatedText: String,

  // NEW
  audioUrl: String,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Message ||
  mongoose.model("Message", MessageSchema);
