import crypto from "crypto";
import Otp from "../models/Otp.js";

export const generateOtpCode = () =>
  crypto.randomInt(100000, 999999).toString();

export const saveOtp = async (userId, type, target, code) => {
  await Otp.deleteMany({ userId, type });
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await Otp.create({ userId, type, target, code, expiresAt });
  return expiresAt;
};

export const verifyOtp = async (userId, type, code) => {
  const record = await Otp.findOne({ userId, type, code }).sort({ createdAt: -1 });
  if (!record) return { valid: false, message: "Invalid OTP" };
  if (record.expiresAt < new Date()) {
    await Otp.deleteMany({ userId, type });
    return { valid: false, message: "OTP expired" };
  }
  await Otp.deleteMany({ userId, type });
  return { valid: true, target: record.target };
};
