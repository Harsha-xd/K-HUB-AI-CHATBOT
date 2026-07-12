import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";
import API from "../api/chatApi";

function Home() {
  

  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeConversation, setActiveConversation] = useState(null);

  const loadConversations = async () => {
      try {
    const res = await API.get("/chat/conversations");
    setConversations(res.data);
  } catch (error) {
    console.error(error);
  }
};
  useEffect(() => {
    const loadConversations = async () => {
      try {
        const res = await API.get("/chat/conversations");
        setConversations(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    loadConversations();
  }, []);

  const sendMessage = async (message) => {
    // Show user's message immediately
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: message,
      },
    ]);
        setLoading(true);
    await loadConversations();
    try {
      const res = await API.post("/chat", {
        message,
        conversationId,
      });

      if (!conversationId) {
  setConversationId(res.data.conversation._id);
}

      // Add AI response
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: res.data.reply,
        },
      ]);
      setLoading(false);

    } catch (error) {
      console.error(error);

      setLoading(false);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong.",
        },
      ]);
    }
  };
  const newChat = () => {
  setActiveConversation(null);
  setMessages([]);
  setConversationId(null);
};
const loadConversation = async (id) => {

    try {

        const res = await API.get(`/chat/${id}`);

        setConversationId(res.data._id);

        setMessages(res.data.messages);

    } catch (err) {

        console.log(err);

    }

};
const deleteConversation = async (id) => {
  try {
    await API.delete(`/chat/${id}`);

    // Refresh sidebar
    await loadConversations();

    // If the deleted chat is currently open, clear it
    if (conversationId === id) {
      setMessages([]);
      setConversationId(null);
    }

  } catch (err) {
    console.error(err);
  }
};

 return (
<div className="flex h-screen overflow-hidden bg-slate-950">   
  <Sidebar newChat={newChat} 
   conversations={conversations} 
   loadConversation={loadConversation}
   deleteConversation={deleteConversation}
   activeConversation={activeConversation}
   />

    <div className="flex-1 flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">

      {/* Top Navigation */}
      <div className="h-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-between px-8 sticky top-0 z-20">

        <div className="flex flex-col items-center justify-center h-full">

        <h1 className="text-xl font-bold text-white">
            K-Hub AI
        </h1>

        </div>
        <div className="flex items-center gap-6">

      <div className="flex items-center gap-2 text-sm text-slate-300">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Online
      </div>

      <div className="px-3 py-1 rounded-full bg-violet-600 text-white text-sm">
          Groq
      </div>

      <button className="text-slate-300 hover:text-white text-xl">
          ⚙️
      </button>

      </div>

      </div>

      <ChatWindow messages={messages} loading = {loading} />

      <ChatInput sendMessage={sendMessage} />

    </div>
  </div>
  
);

}
export default Home;