import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import imageUrl from "../utils/imageUrl";
import getErrorMessage from "../utils/getErrorMessage";

export default function Experts() {
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    api
      .get("/users/experts")
      .then(({ data }) => setExperts(data))
      .catch((e) => setErr(getErrorMessage(e)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Agriculture Experts</h1>
        <p className="text-sm text-gray-500 mt-1">Message verified experts for personal advice</p>
      </div>

      {err && <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{err}</p>}

      {loading ? (
        <p className="text-gray-500 text-center py-12">Loading experts...</p>
      ) : experts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-emerald-200 p-8 text-center">
          <p className="text-gray-600">No experts listed yet.</p>
          <p className="text-sm text-gray-400 mt-2">
            Ask admin to set a user role to &quot;expert&quot; in the database.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {experts.map((ex) => (
            <div
              key={ex._id}
              className="bg-white rounded-2xl border border-emerald-100 p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center shadow-sm"
            >
              {ex.profileImage ? (
                <img
                  src={imageUrl(ex.profileImage)}
                  alt=""
                  className="w-14 h-14 rounded-full object-cover"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-xl">
                  {ex.name?.[0]}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 flex items-center gap-2">
                  {ex.name}
                  {ex.isVerifiedExpert && (
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">
                      Verified
                    </span>
                  )}
                </p>
                <p className="text-sm text-gray-500">{ex.village || "Agriculture expert"}</p>
                {ex.crops?.length > 0 && (
                  <p className="text-xs text-gray-400 mt-1">{ex.crops.join(", ")}</p>
                )}
              </div>
              <Link
                to={`/messages/${ex._id}`}
                className="shrink-0 px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700"
              >
                Message
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
