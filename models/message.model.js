import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  userMessage: { type: String, required: true },
  detectedIntent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Intent"
  },
  replyMessage: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Message", messageSchema);
