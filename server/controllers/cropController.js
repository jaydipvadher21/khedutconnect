import { uploadImage } from "../config/cloudinary.js";
import {
  seasonalCrops,
  getCropAdvice,
  getBestSeasonForCrop,
} from "../data/cropKnowledge.js";

export const getSeasonalGuide = async (req, res) => {
  try {
    res.json({ seasons: seasonalCrops });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCropSeasonAdvice = async (req, res) => {
  try {
    const { crop } = req.params;
    const advice = getBestSeasonForCrop(crop);
    res.json(advice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const analyzeCrop = async (req, res) => {
  try {
    const { cropName, symptoms } = req.body;
    if (!cropName?.trim()) {
      return res.status(400).json({ message: "Crop name is required" });
    }

    let imageUrl = null;
    if (req.file) {
      imageUrl = await uploadImage(req.file, "crops");
    }

    const diseaseAdvice = getCropAdvice(cropName, symptoms || "");
    const seasonAdvice = getBestSeasonForCrop(cropName);

    res.json({
      imageUrl,
      cropName: cropName.trim(),
      symptoms: symptoms || "",
      analysis: {
        ...diseaseAdvice,
        season: seasonAdvice,
        note: imageUrl
          ? "Photo saved. Disease suggestion is based on crop type and symptoms — consult an expert for confirmation."
          : "Add symptoms or photo for better guidance. Consult a verified expert for field confirmation.",
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
