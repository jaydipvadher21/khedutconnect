import express from "express";
import {
  registerUser,
  loginUser,
  checkAdminSetup,
  createAdmin,
  loginAdmin,
  getCurrentUser,
} from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/admin/setup", checkAdminSetup);
router.post("/admin/create", createAdmin);
router.post("/admin/login", loginAdmin);

router.get("/me", authMiddleware, getCurrentUser);

export default router;
