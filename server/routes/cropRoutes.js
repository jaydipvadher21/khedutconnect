import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { handleUpload } from "../middleware/upload.js";
import {
  getSeasonalGuide,
  getCropSeasonAdvice,
  analyzeCrop,
} from "../controllers/cropController.js";

const router = express.Router();

router.get("/seasons", getSeasonalGuide);
router.get("/season/:crop", getCropSeasonAdvice);
router.post("/analyze", authMiddleware, handleUpload, analyzeCrop);

export default router;
