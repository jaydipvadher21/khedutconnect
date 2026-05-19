import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import imageUrl from "../utils/imageUrl";
import getErrorMessage from "../utils/getErrorMessage";

export default function Messages() {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    api
      .get("/messages/conversations")
      .then(({ data }) => setConversations(data))
      .catch((e) => setErr(getErrorMessage(e)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
        <Link to="/experts" className="text-sm text-emerald-600 font-medium hover:underline">
          Find experts
        </Link>
      </div>

      {err && <p className="text-red-600 text-sm">{err}</p>}

      {loading ? (
        <p className="text-gray-500 text-center py-12">Loading...</p>
      ) : conversations.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed p-8 text-center text-gray-500">
          No conversations yet. Message an expert from the Experts page.
        </div>
      ) : (
        <div className="space-y-2">
          {conversations.map(({ user, lastMessage, lastAt, unread }) => (
            <Link
              key={user._id}
              to={`/messages/${user._id}`}
              className="flex items-center gap-4 bg-white rounded-xl border border-emerald-100 p-4 hover:border-emerald-300 transition"
            >
              {user.profileImage ? (
                <img src={imageUrl(user.profileImage)} alt="" className="w-12 h-12 rounded-full object-cover" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                  {user.name?.[0]}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-500 truncate">{lastMessage}</p>
              </div>
              <div className="text-right shrink-0">
                {unread > 0 && (
                  <span className="inline-block bg-emerald-600 text-white text-xs px-2 py-0.5 rounded-full">
                    {unread}
                  </span>
                )}
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(lastAt).toLocaleDateString()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
