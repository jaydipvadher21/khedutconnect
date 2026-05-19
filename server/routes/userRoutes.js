import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { handleUpload } from "../middleware/upload.js";
import {
  updateProfile,
  uploadProfileImage,
  getExperts,
} from "../controllers/userController.js";
import {
  sendEmailOtpHandler,
  verifyEmailOtpHandler,
  sendPhoneOtpHandler,
  verifyPhoneOtpHandler,
} from "../controllers/otpController.js";

const router = express.Router();

router.get("/experts", authMiddleware, getExperts);
router.patch("/profile", authMiddleware, updateProfile);
router.post("/profile/image", authMiddleware, handleUpload, uploadProfileImage);

router.post("/otp/email/send", authMiddleware, sendEmailOtpHandler);
router.post("/otp/email/verify", authMiddleware, verifyEmailOtpHandler);
router.post("/otp/phone/send", authMiddleware, sendPhoneOtpHandler);
router.post("/otp/phone/verify", authMiddleware, verifyPhoneOtpHandler);

export default router;
