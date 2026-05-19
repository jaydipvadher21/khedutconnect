import User from "../models/User.js";
import { generateOtpCode, saveOtp, verifyOtp } from "../utils/otpService.js";
import { sendEmailOtp } from "../utils/mailService.js";
import { sendSmsOtp } from "../utils/smsService.js";

const devOtpHint = (mode) =>
  process.env.NODE_ENV !== "production" && mode === "console";

export const sendEmailOtpHandler = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const code = generateOtpCode();
    await saveOtp(user._id, "email", user.email, code);
    const result = await sendEmailOtp(user.email, code);

    res.json({
      message: "OTP sent to your email",
      ...(devOtpHint(result.mode) && { devOtp: code }),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyEmailOtpHandler = async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ message: "OTP code is required" });

    const result = await verifyOtp(req.user._id, "email", code);
    if (!result.valid) return res.status(400).json({ message: result.message });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { emailVerified: true },
      { new: true }
    ).select("-password");

    res.json({ message: "Email verified successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const sendPhoneOtpHandler = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user?.phone) {
      return res.status(400).json({ message: "Add mobile number in profile first" });
    }

    const code = generateOtpCode();
    await saveOtp(user._id, "phone", user.phone, code);
    const result = await sendSmsOtp(user.phone, code);

    res.json({
      message: "OTP sent to your mobile",
      ...(devOtpHint(result.mode) && { devOtp: code }),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyPhoneOtpHandler = async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ message: "OTP code is required" });

    const result = await verifyOtp(req.user._id, "phone", code);
    if (!result.valid) return res.status(400).json({ message: result.message });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { phoneVerified: true },
      { new: true }
    ).select("-password");

    res.json({ message: "Mobile verified successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
