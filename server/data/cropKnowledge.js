export const seasonalCrops = {
  kharif: {
    season: "Kharif (June – October)",
    crops: ["Cotton", "Rice", "Maize", "Groundnut", "Soybean", "Bajra"],
    tips: "Monsoon sowing; ensure drainage and pest monitoring during humid months.",
  },
  rabi: {
    season: "Rabi (October – March)",
    crops: ["Wheat", "Mustard", "Gram", "Potato", "Tomato", "Onion"],
    tips: "Irrigation planning is critical; use certified seeds for better yield.",
  },
  summer: {
    season: "Summer (March – June)",
    crops: ["Watermelon", "Cucumber", "Moong", "Urad", "Fodder crops"],
    tips: "Focus on water management and heat-tolerant varieties.",
  },
};

export const cropDiseases = {
  tomato: [
    {
      name: "Early Blight",
      symptoms: "Brown spots with rings on lower leaves",
      treatment: "Remove infected leaves; spray Mancozeb or Copper oxychloride; improve spacing.",
    },
    {
      name: "Leaf Curl Virus",
      symptoms: "Curled, yellowing leaves; stunted growth",
      treatment: "Control whiteflies; remove infected plants; use virus-resistant varieties.",
    },
  ],
  cotton: [
    {
      name: "Bollworm",
      symptoms: "Holes in bolls and squares",
      treatment: "Monitor with pheromone traps; use recommended IPM pesticides as per local agri officer.",
    },
  ],
  wheat: [
    {
      name: "Rust",
      symptoms: "Orange/brown pustules on leaves",
      treatment: "Spray Propiconazole; use rust-resistant varieties next season.",
    },
  ],
  rice: [
    {
      name: "Blast",
      symptoms: "Diamond-shaped lesions on leaves",
      treatment: "Avoid excess nitrogen; Tricyclazole spray at early stage.",
    },
  ],
  potato: [
    {
      name: "Late Blight",
      symptoms: "Dark water-soaked patches on leaves",
      treatment: "Metalaxyl + Mancozeb spray; ensure field drainage.",
    },
  ],
  default: [
    {
      name: "General fungal infection",
      symptoms: "Spots, wilting, or discoloration on leaves",
      treatment: "Remove affected parts; improve airflow; consult local Krishi Vigyan Kendra for fungicide.",
    },
    {
      name: "Nutrient deficiency",
      symptoms: "Yellowing between veins, stunted growth",
      treatment: "Soil test recommended; balanced NPK and micronutrients as per soil report.",
    },
  ],
};

export const getCropAdvice = (cropName, symptoms = "") => {
  const key = (cropName || "").toLowerCase().trim();
  const matchedKey =
    Object.keys(cropDiseases).find((k) => key.includes(k)) || "default";
  const diseases = cropDiseases[matchedKey] || cropDiseases.default;

  const symptomLower = symptoms.toLowerCase();
  let likely = diseases[0];
  for (const d of diseases) {
    if (
      symptomLower &&
      (symptomLower.includes(d.name.toLowerCase()) ||
        d.symptoms.toLowerCase().split(" ").some((w) => w.length > 4 && symptomLower.includes(w)))
    ) {
      likely = d;
      break;
    }
  }

  return {
    crop: cropName || "Unknown crop",
    likelyDisease: likely.name,
    symptoms: likely.symptoms,
    treatment: likely.treatment,
    allDiseases: diseases,
    prevention: [
      "Use disease-free seeds from trusted sources",
      "Rotate crops each season",
      "Avoid overhead irrigation in humid weather",
      "Scout field weekly for early signs",
    ],
  };
};

export const getBestSeasonForCrop = (cropName) => {
  const key = (cropName || "").toLowerCase();
  for (const [period, data] of Object.entries(seasonalCrops)) {
    if (data.crops.some((c) => key.includes(c.toLowerCase()) || c.toLowerCase().includes(key))) {
      return { bestSeason: data.season, tips: data.tips, period };
    }
  }
  return {
    bestSeason: "Consult local calendar for your region",
    tips: "Match sowing with monsoon/rabi windows based on crop type.",
    period: null,
  };
};
