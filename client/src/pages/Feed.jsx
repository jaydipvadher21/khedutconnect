import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import imageUrl from "../utils/imageUrl";
import getErrorMessage from "../utils/getErrorMessage";

const categories = ["", "Crop problem", "Farming tip", "Pest issue", "Irrigation advice"];

export default function Feed() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", category: "Crop problem" });
  const [imageFile, setImageFile] = useState(null);

  const loadPosts = () => {
    setLoading(true);
    const q = filter ? `?category=${encodeURIComponent(filter)}` : "";
    api
      .get(`/posts${q}`)
      .then(({ data }) => setPosts(data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPosts();
  }, [filter]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("description", form.description);
      fd.append("category", form.category);
      if (imageFile) fd.append("image", imageFile);
      await api.post("/posts", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setForm({ title: "", description: "", category: "Crop problem" });
      setImageFile(null);
      setShowForm(false);
      loadPosts();
    } catch (err) {
      setError(getErrorMessage(err, "Failed to create post"));
    } finally {
      setSubmitting(false);
    }
  };

  const toggleLike = async (postId) => {
    try {
      const { data } = await api.put(`/posts/${postId}/like`);
      setPosts((prev) => prev.map((p) => (p._id === postId ? data : p)));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Community Feed</h1>
          <p className="text-sm text-gray-500">Ask questions & share farming experiences</p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700"
        >
          {showForm ? "Cancel" : "+ New post"}
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((c) => (
          <button
            key={c || "all"}
            type="button"
            onClick={() => setFilter(c)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
              filter === c
                ? "bg-emerald-600 text-white border-emerald-600"
                : "bg-white text-gray-600 border-gray-200"
            }`}
          >
            {c || "All"}
          </button>
        ))}
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white rounded-2xl border border-emerald-100 p-5 space-y-4 shadow-sm">
          <input
            required
            placeholder="Title — e.g. Tomato leaves drying"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-emerald-500/30 outline-none"
          />
          <textarea
            required
            rows={3}
            placeholder="Describe your question or experience..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-emerald-500/30 outline-none resize-none"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-gray-200"
          >
            {categories.filter(Boolean).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-lg bg-emerald-600 text-white font-semibold disabled:opacity-60"
          >
            {submitting ? "Posting..." : "Share post"}
          </button>
        </form>
      )}

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>
      )}

      {loading ? (
        <p className="text-center text-gray-500 py-12">Loading feed...</p>
      ) : posts.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-emerald-200">
          <p className="text-gray-500">No posts yet. Be the first to ask a question!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => {
            const liked = post.likes?.some((id) => String(id?._id || id) === String(user?._id));
            return (
              <article key={post._id} className="bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden">
                {post.image && (
                  <img src={imageUrl(post.image)} alt="" className="w-full h-48 object-cover" />
                )}
                <div className="p-5">
                  {post.category && (
                    <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                      {post.category}
                    </span>
                  )}
                  <h2 className="mt-2 font-semibold text-gray-900">{post.title}</h2>
                  <p className="mt-2 text-sm text-gray-600 whitespace-pre-wrap">{post.description}</p>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-gray-500">
                      {post.user?.name}
                      {post.user?.village ? ` · ${post.user.village}` : ""}
                      {post.user?.isVerifiedExpert && (
                        <span className="ml-1 text-emerald-600 font-medium">✓ Expert</span>
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleLike(post._id)}
                      className={`flex items-center gap-1 ${liked ? "text-red-500" : "text-gray-400"}`}
                    >
                      ❤️ {post.likes?.length || 0}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
