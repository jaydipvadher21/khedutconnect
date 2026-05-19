import { useEffect, useState, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import imageUrl from "../utils/imageUrl";
import getErrorMessage from "../utils/getErrorMessage";

export default function Chat() {
  const { userId } = useParams();
  const { user } = useAuth();
  const [other, setOther] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const bottomRef = useRef(null);

  const load = () => {
    api
      .get(`/messages/${userId}`)
      .then(({ data }) => {
        setOther(data.other);
        setMessages(data.messages);
      })
      .catch((e) => setErr(getErrorMessage(e)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    const interval = setInterval(load, 8000);
    return () => clearInterval(interval);
  }, [userId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const { data } = await api.post("/messages", { receiverId: userId, text });
      setMessages((prev) => [...prev, data]);
      setText("");
    } catch (error) {
      setErr(getErrorMessage(error));
    }
  };

  if (loading) {
    return <p className="text-center text-gray-500 py-12">Loading chat...</p>;
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center gap-3 pb-4 border-b border-emerald-100">
        <Link to="/messages" className="text-emerald-600 text-sm font-medium">
          ← Back
        </Link>
        {other?.profileImage ? (
          <img src={imageUrl(other.profileImage)} alt="" className="w-10 h-10 rounded-full object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
            {other?.name?.[0]}
          </div>
        )}
        <div>
          <p className="font-semibold text-gray-900">{other?.name}</p>
          {other?.isVerifiedExpert && (
            <p className="text-xs text-emerald-600">Verified expert</p>
          )}
        </div>
      </div>

      {err && <p className="text-red-600 text-sm mb-2">{err}</p>}

      <div className="flex-1 overflow-y-auto py-4 space-y-3">
        {messages.map((m) => {
          const mine = String(m.sender?._id || m.sender) === String(user?._id);
          return (
            <div key={m._id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${
                  mine
                    ? "bg-emerald-600 text-white rounded-br-md"
                    : "bg-white border border-emerald-100 text-gray-800 rounded-bl-md"
                }`}
              >
                {m.text}
                <p className={`text-[10px] mt-1 ${mine ? "text-emerald-100" : "text-gray-400"}`}>
                  {new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={send} className="flex gap-2 pt-4 border-t border-emerald-100">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500/30 outline-none"
        />
        <button
          type="submit"
          className="px-5 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
        >
          Send
        </button>
      </form>
    </div>
  );
}
