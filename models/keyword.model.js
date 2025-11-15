import mongoose from "mongoose";

const keywordSchema = new mongoose.Schema({
  keyword: { type: String, required: true },
  intentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Intent",
    required: true
  }
});

export default mongoose.model("Keyword", keywordSchema);
