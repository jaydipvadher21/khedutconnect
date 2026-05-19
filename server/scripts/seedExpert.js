/**
 * Run once: node scripts/seedExpert.js
 * Creates a demo expert if none exists.
 */
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

dotenv.config();

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const exists = await User.findOne({ role: "expert" });
  if (exists) {
    console.log("Expert already exists:", exists.email);
    process.exit(0);
  }
  const password = await bcrypt.hash("expert123", 10);
  await User.create({
    name: "Dr. Priya Patel",
    email: "expert@khedutconnect.com",
    password,
    role: "expert",
    isVerifiedExpert: true,
    village: "Anand",
    crops: ["Cotton", "Wheat", "Tomato"],
    farmingExperience: "12 years agriculture extension",
    emailVerified: true,
  });
  console.log("Expert created: expert@khedutconnect.com / expert123");
  process.exit(0);
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
