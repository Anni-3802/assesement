import mongoose from "mongoose";
import Intent from "./models/intent.model.js";
import Keyword from "./models/keyword.model.js";
import Reply from "./models/reply.model.js";

mongoose.connect("mongodb://127.0.0.1:27017/chatbot");

async function seed() {
  console.log("Seeding started...");

  // 1. Create intents
  const greeting = await Intent.create({ name: "greeting" });
  const goodbye = await Intent.create({ name: "goodbye" });
  const help = await Intent.create({ name: "help" });
  const order = await Intent.create({ name: "order_status" });

  // 2. Insert keywords
  await Keyword.insertMany([
    { keyword: "hi", intentId: greeting._id },
    { keyword: "hello", intentId: greeting._id },

    { keyword: "bye", intentId: goodbye._id },

    { keyword: "help", intentId: help._id },
    { keyword: "assist", intentId: help._id },

    { keyword: "order", intentId: order._id },
    { keyword: "tracking", intentId: order._id }
  ]);

  // 3. Insert replies
  await Reply.insertMany([
    { replyText: "Hello! How can I help you?", intentId: greeting._id },
    { replyText: "Hi! Need any assistance?", intentId: greeting._id },

    { replyText: "Goodbye! Take care.", intentId: goodbye._id },
    { replyText: "See you soon!", intentId: goodbye._id },

    { replyText: "Sure! I'm here to assist you.", intentId: help._id },
    { replyText: "How can I help you today?", intentId: help._id },

    { replyText: "Your order is being processed.", intentId: order._id },
    { replyText: "You can track your order on the orders page.", intentId: order._id }
  ]);

  console.log("Seeding completed successfully!");
  process.exit();
}

seed();
