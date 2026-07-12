import { useEffect, useRef } from "react";

export default function ChatWindow({ messages, loading }) {
  const bottomRef = useRef(null);

useEffect(() => {
  bottomRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [messages, loading]);
  return (
    <div className="flex-1 overflow-y-auto p-8">

      {messages.length === 0 ? (

        <div className="h-full flex flex-col items-center justify-center text-center">

          <h1 className="text-5xl font-bold text-white">
            🧠 K-Hub AI
          </h1>

          <p className="mt-4 text-slate-400 text-lg">
            Your Intelligent Coding Assistant
          </p>

          <p className="mt-2 text-slate-500">
            Ask anything about AI, Programming, React,
            Node.js or your Projects.
          </p>

        </div>

      ) : (

        <div className="space-y-6">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`flex ${
                msg.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-2xl rounded-2xl px-5 py-4 shadow-lg transition-all duration-300 ${
                  msg.role === "user"
                    ? "bg-violet-600 text-white hover:bg-violet-500"
                    : "bg-slate-700 text-white hover:bg-slate-600"
                }`}
              >

                <p className="text-xs opacity-70 mb-2">
                  {msg.role === "user"
                    ? "👤 You"
                    : "🤖 K-Hub AI"}
                </p>

                <p className="whitespace-pre-wrap break-words leading-7">
                  {msg.content}
                </p>
              </div>

            </div>

          ))}

        </div>

      )}
      {loading && (
        <div className="flex justify-start">
          <div className="bg-slate-700 text-white rounded-2xl px-5 py-4 shadow-lg max-w-xs">
            <p className="text-xs opacity-70 mb-2">
              🤖 K-Hub AI
            </p>

            <div className="flex gap-2">
              <span className="w-2 h-2 rounded-full bg-white animate-bounce"></span>
              <span
                className="w-2 h-2 rounded-full bg-white animate-bounce"
                style={{ animationDelay: "0.15s" }}
              ></span>
              <span
                className="w-2 h-2 rounded-full bg-white animate-bounce"
                style={{ animationDelay: "0.3s" }}
              ></span>
            </div>
          </div>
        </div>
      )}
      <div ref={bottomRef}></div>
    </div>
  );
}
