import { useEffect, useState, useRef } from "react";
import ChatHeader from "./components/ChatHeader/ChatHeader.jsx";
import Sidebar from "./components/sidebar/Sidebar.jsx";
import MessageList from "./components/MessageList/MessageList.jsx";
import ChatInput from "./components/ChatInput/ChatInput.jsx";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3777";

function App() {
  const [conversations, setConversations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const lastMessageRef = useRef(null);

  async function fetchConversations() {
    try {
      const response = await axios.get(
        `${API_URL}/api/chat/conversations`,
      );

      console.log(response.data.data);
      setConversations(response.data.data);
    } catch (error) {
      console.log(error.message);
    }
  }

  async function handleSubmit(question) {
    if (!question.trim()) {
      return;
    }

    const tempQuestion = {
      id: Date.now(),
      content: question.trim(),
      role: "user",
    };

    setConversations((prev) => [...prev, tempQuestion]);

    try {
      setIsLoading(true);

      const response = await axios.post(
        `${API_URL}/api/chat/conversations`,
        {
          question: question.trim(),
        },
      );

      console.log(response.data);

      // We will use the exact response structure from your backend here.
      // For now, reload the conversations after sending.
      await fetchConversations();
    } catch (error) {
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    lastMessageRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [conversations, isLoading]);

  return (
    <div className="app">
      <Sidebar />

      <main className="main">
        <ChatHeader />

        <MessageList
          lastMessageRef={lastMessageRef}
          isLoading={isLoading}
          conversations={conversations}
        />

        <ChatInput isLoading={isLoading} handleSubmit={handleSubmit} />
      </main>
    </div>
  );
}

export default App;
