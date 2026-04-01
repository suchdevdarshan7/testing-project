import express from "express";
import {
  getConversationHistory,
  handleChat,
  clearConversation,
} from "../controllers/appController.js";
const router = express.Router();

router.post("/chat", handleChat);

router.get("/conversation/:conversationId", getConversationHistory);

router.delete("/conversation/:conversationId", clearConversation);


export default router;
