import { useState } from "react";

export default function ChatInput({ sendMessage }) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;

    sendMessage(message);
    setMessage("");
  };

  return (
    <div className="bg-slate-900 p-5 border-t border-slate-700">

      <div className="flex gap-3">

        <input
          className="flex-1 rounded-2xl bg-slate-800 border border-slate-700 focus:border-violet-500 focus:ring-2 focus:ring-violet-500 text-white px-5 py-4 outline-none transition-all"
          placeholder="Ask K-Hub AI anything..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />

        <button
        onClick={handleSend}
        disabled={!message.trim()}
        className={`
          px-5 py-3 rounded-xl font-semibold transition-all duration-300
          flex items-center justify-center
          ${
            message.trim()
              ? "bg-violet-600 hover:bg-violet-700 hover:scale-105 text-white shadow-lg shadow-violet-600/30"
              : "bg-slate-700 text-slate-400 cursor-not-allowed"
          }
        `}
      >
        ➜
      </button>

      </div>

    </div>
  );
}