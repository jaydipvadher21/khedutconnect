import User from "../models/User.js";
import { uploadImage } from "../config/cloudinary.js";

export const updateProfile = async (req, res) => {
  try {
    const { name, village, phone, crops, farmingExperience } = req.body;
    const updates = {};

    if (name?.trim()) updates.name = name.trim();
    if (village !== undefined) updates.village = village?.trim();
    if (farmingExperience !== undefined) updates.farmingExperience = farmingExperience?.trim();
    if (phone !== undefined) {
      const cleaned = phone.replace(/\D/g, "");
      if (cleaned && cleaned !== req.user.phone?.replace(/\D/g, "")) {
        updates.phone = cleaned;
        updates.phoneVerified = false;
      } else if (phone === "") {
        updates.phone = "";
        updates.phoneVerified = false;
      }
    }
    if (crops !== undefined) {
      updates.crops = Array.isArray(crops)
        ? crops
        : String(crops)
            .split(",")
            .map((c) => c.trim())
            .filter(Boolean);
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    }).select("-password");

    res.json({ message: "Profile updated", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image file provided" });
    }

    const imageUrl = await uploadImage(req.file, "profiles");
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { profileImage: imageUrl },
      { new: true }
    ).select("-password");

    res.json({ message: "Profile image updated", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getExperts = async (req, res) => {
  try {
    const experts = await User.find({
      $or: [{ role: "expert" }, { isVerifiedExpert: true }],
    })
      .select("name email village crops profileImage isVerifiedExpert farmingExperience")
      .sort({ isVerifiedExpert: -1, name: 1 });

    res.json(experts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
