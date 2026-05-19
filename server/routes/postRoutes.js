import express from "express";
import {
  createPost,
  getAllPosts,
  likePost,
  deletePost,
} from "../controllers/postController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { handleUpload } from "../middleware/upload.js";

const router = express.Router();

router.get("/", getAllPosts);
router.post("/", authMiddleware, handleUpload, createPost);
router.put("/:id/like", authMiddleware, likePost);
router.delete("/:id", authMiddleware, deletePost);

export default router;