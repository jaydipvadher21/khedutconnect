import { useEffect, useState } from "react";
import api from "../api/axios";
import imageUrl from "../utils/imageUrl";
import getErrorMessage from "../utils/getErrorMessage";

export default function CropAdvisory() {
  const [seasons, setSeasons] = useState(null);
  const [cropName, setCropName] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    api.get("/crop/seasons").then(({ data }) => setSeasons(data.seasons));
  }, []);

  const analyze = async (e) => {
    e.preventDefault();
    if (!cropName.trim()) return;
    setLoading(true);
    setErr("");
    setResult(null);
    try {
      const fd = new FormData();
      fd.append("cropName", cropName);
      fd.append("symptoms", symptoms);
      if (imageFile) fd.append("image", imageFile);
      const { data } = await api.post("/crop/analyze", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(data);
    } catch (error) {
      setErr(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Crop Advisory</h1>
        <p className="text-sm text-gray-500 mt-1">
          Upload crop photo, detect possible disease & get seasonal advice
        </p>
      </div>

      {seasons && (
        <section className="bg-white rounded-2xl border border-emerald-100 p-5 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-3">Best crops by season</h2>
          <div className="space-y-3">
            {Object.entries(seasons).map(([key, s]) => (
              <div key={key} className="p-3 rounded-xl bg-emerald-50 text-sm">
                <p className="font-medium text-emerald-800">{s.season}</p>
                <p className="text-gray-600 mt-1">{s.crops.join(", ")}</p>
                <p className="text-gray-500 text-xs mt-1">{s.tips}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <form onSubmit={analyze} className="bg-white rounded-2xl border border-emerald-100 p-6 space-y-4 shadow-sm">
        <h2 className="font-semibold text-gray-900">Analyze your crop</h2>
        <input
          required
          placeholder="Crop name — e.g. Tomato, Cotton, Wheat"
          value={cropName}
          onChange={(e) => setCropName(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-emerald-500/30 outline-none"
        />
        <textarea
          rows={3}
          placeholder="Symptoms — yellow leaves, spots, wilting..."
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-200 resize-none outline-none focus:ring-2 focus:ring-emerald-500/30"
        />
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Crop photo (optional)</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            className="mt-1 block w-full text-sm"
          />
        </label>
        {err && <p className="text-red-600 text-sm">{err}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold disabled:opacity-60"
        >
          {loading ? "Analyzing..." : "Get crop advice"}
        </button>
      </form>

      {result && (
        <section className="bg-white rounded-2xl border border-emerald-100 overflow-hidden shadow-sm">
          {result.imageUrl && (
            <img src={imageUrl(result.imageUrl)} alt="Crop" className="w-full h-56 object-cover" />
          )}
          <div className="p-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-900">
              Analysis: {result.analysis.crop}
            </h3>
            <p className="text-sm text-gray-500">{result.analysis.note}</p>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
              <p className="text-xs font-semibold text-amber-800 uppercase">Likely issue</p>
              <p className="font-semibold text-gray-900 mt-1">{result.analysis.likelyDisease}</p>
              <p className="text-sm text-gray-600 mt-1">{result.analysis.symptoms}</p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
              <p className="text-xs font-semibold text-emerald-800 uppercase">Treatment</p>
              <p className="text-sm text-gray-700 mt-1">{result.analysis.treatment}</p>
            </div>

            <div className="p-4 rounded-xl bg-sky-50 border border-sky-100">
              <p className="text-xs font-semibold text-sky-800 uppercase">Best season</p>
              <p className="text-sm font-medium text-gray-900 mt-1">
                {result.analysis.season.bestSeason}
              </p>
              <p className="text-sm text-gray-600 mt-1">{result.analysis.season.tips}</p>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-900 mb-2">Prevention tips</p>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                {result.analysis.prevention.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
