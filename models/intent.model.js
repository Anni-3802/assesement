import mongoose from "mongoose";

const intentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }
});

export default mongoose.model("Intent", intentSchema);
