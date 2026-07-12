import express from "express";
import { chatWithAI } from "../controllers/chatController.js";
import { getConversations } from "../controllers/chatController.js";
import { getConversationById } from "../controllers/chatController.js";
import { deleteConversation } from "../controllers/chatController.js";

const router = express.Router();

// POST /api/chat
router.post("/", chatWithAI);
router.get("/conversations", getConversations);
router.get("/:id", getConversationById);
router.delete("/:id", deleteConversation);


export default router;