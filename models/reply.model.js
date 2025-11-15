import mongoose from "mongoose";

const replySchema = new mongoose.Schema({
  replyText: { type: String, required: true },
  intentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Intent",
    required: true
  }
});

export default mongoose.model("Reply", replySchema);
