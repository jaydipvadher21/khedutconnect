import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getConversations,
  getMessagesWithUser,
  sendMessage,
} from "../controllers/messageController.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/conversations", getConversations);
router.get("/:userId", getMessagesWithUser);
router.post("/", sendMessage);

export default router;
