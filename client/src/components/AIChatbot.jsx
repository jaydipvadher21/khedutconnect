import { useState, useRef, useEffect } from "react";
import { useLang } from "../context/LanguageContext";
import { HiOutlineChat, HiOutlineX, HiOutlinePaperAirplane } from "react-icons/hi";

export default function AIChatbot() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: t("chatbotWelcome") },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

 
  useEffect(() => {
    setMessages([{ role: "assistant", content: t("chatbotWelcome") }]);
  }, [lang]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const systemPrompt = lang === "gu"
    ? `તમે KhedutBot છો — ભારતીય ખેડૂતો માટે AI ખેતી સહાયક. ગુજરાતીમાં જ જવાબ આપો. ટૂંકા, સ્પષ્ટ, વ્યવહારુ જવાબ આપો. પાક, રોગ, જીવાત, ખાતર, સિંચાઈ, Gujarat ની ખેતી, Kharif/Rabi/Summer Season, અને ભારતીય ખેતી પ્રથાઓ વિશે મદદ કરો. ગ્રામ્ય ખેડૂતો સમજી શકે તેવી સરળ ભાષા વાપરો.`
    : `You are KhedutBot — an AI farming assistant for Indian farmers. Reply in English. Give short, clear, practical answers. Help with crops, diseases, pests, fertilizers, irrigation, Gujarat farming, Kharif/Rabi/Summer seasons, and Indian agricultural practices. Use simple language that rural farmers can understand.`;

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const apiMessages = newMessages
        .slice(-10) 
        .map(({ role, content }) => ({ role, content }));

        const response = await fetch("http://localhost:2106/api/chatbot", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          
            body: JSON.stringify({
              systemPrompt,
              messages: apiMessages,
            }),
          });
          
          const data = await response.json();
          
          const text =
            data.content?.find((b) => b.type === "text")?.text || "...";

     
      setMessages((prev) => [...prev, { role: "assistant", content: text }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: lang === "gu"
            ? "માફ કરશો, જોડાણ ભૂલ. ફરી પ્રયાસ કરો."
            : "Sorry, connection error. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 w-14 h-14 rounded-full bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 transition flex items-center justify-center"
        aria-label="Open AI farming assistant"
      >
        {open ? (
          <HiOutlineX className="w-6 h-6" />
        ) : (
          <HiOutlineChat className="w-6 h-6" />
        )}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-36 right-4 md:bottom-24 md:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm bg-white rounded-2xl shadow-2xl border border-emerald-100 flex flex-col overflow-hidden"
          style={{ height: "min(500px, calc(100vh - 180px))" }}>

          {/* Header */}
          <div className="bg-emerald-600 px-4 py-3 flex items-center gap-3">
         
            <img
              src="/logo.png"
              alt="KhedutConnect"
              className="w-20 h-20 object-contain"
            />
         
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">{t("chatbotTitle")}</p>
              <p className="text-emerald-100 text-xs">{t("chatbotSubtitle")}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-emerald-100 hover:text-white"
              aria-label="Close"
            >
              <HiOutlineX className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-sm mr-2 shrink-0 mt-0.5">
                    🌾
                  </div>
                )}
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-emerald-600 text-white rounded-br-md"
                      : "bg-white border border-emerald-100 text-gray-800 rounded-bl-md shadow-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-sm mr-2 shrink-0">
                  🌾
                </div>
                <div className="bg-white border border-emerald-100 rounded-2xl rounded-bl-md px-3 py-2 shadow-sm">
                  <span className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-emerald-100 bg-white flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder={t("chatbotPlaceholder")}
              className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-emerald-500/30 outline-none"
              disabled={loading}
            />
            <button
              type="button"
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              aria-label={t("chatbotSend")}
            >
              <HiOutlinePaperAirplane className="w-4 h-4 rotate-90" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}