import express from "express";
import mongoose from "mongoose";

import Intent from "./models/intent.model.js";
import Keyword from "./models/keyword.model.js";
import Reply from "./models/reply.model.js";
import Message from "./models/message.model.js";

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/chatbot");

 

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message.toLowerCase();

  //  Fetch all keywords with intents
  const keywords = await Keyword.find().populate("intentId");

  let detectedIntent = null;

  //  Detect intent
  for (let item of keywords) {
    if (userMessage.includes(item.keyword.toLowerCase())) {
      detectedIntent = item.intentId._id;
      break;
    }
  }

  //  Get reply
  let replyText = "Sorry, I didn't understand that.";

  if (detectedIntent) {
    const replies = await Reply.find({ intentId: detectedIntent });
    if (replies.length > 0) {
      replyText = replies[Math.floor(Math.random() * replies.length)].replyText;
    }
  }

  //  Save message
  await Message.create({
    userMessage,
    detectedIntent,
    replyMessage: replyText
  });

  res.json({ reply: replyText });
});

app.listen(5000, () => console.log("Server running on 5000"));
