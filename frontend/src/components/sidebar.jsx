export default function Sidebar({
  newChat,
  conversations,
  loadConversation,
  deleteConversation,
  activeConversation,
}) {
  return (
    <div className="w-72 h-screen bg-slate-900 text-white flex flex-col p-6 border-r border-slate-700 overflow-y-auto">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-violet-400">
          🧠 K-Hub AI
        </h1>

        <p className="text-slate-400 text-sm mt-2">
          Your AI Assistant
        </p>

        <button
          onClick={newChat}
          className="mt-8 w-full bg-violet-600 hover:bg-violet-700 transition rounded-xl py-3 font-semibold"
        >
          ＋ New Chat
        </button>

        <h2 className="text-slate-400 uppercase text-xs mt-10 mb-3">
          Recent Chats
        </h2>
      </div>

      {/* Scrollable Chat List */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">

        {conversations.map((chat) => (

          <div
            key={chat._id}
            className={`flex items-center justify-between rounded-xl p-3 transition ${
              activeConversation === chat._id
                ? "bg-violet-600"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >

            <button
              onClick={() => loadConversation(chat._id)}
              className="flex-1 text-left truncate"
              title={chat.title}
            >
              💬 {chat.title}
            </button>

            <button
              onClick={() => deleteConversation(chat._id)}
              className="ml-3 p-2 rounded-lg text-red-400 hover:bg-red-500/20 hover:text-red-300 transition"
            >
              🗑
            </button>

          </div>

        ))}

      </div>

      {/* Footer */}
      <div className="pt-4 text-center text-slate-500 text-sm border-t border-slate-800">
        Made by Harsha Vardhan
      </div>

    </div>
  );
}