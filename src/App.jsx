import { useEffect, useState } from "react";
import IntroScreen from "./components/IntroScreen";
import ChatPage from "./pages/ChatPage";

function App() {
  const createFreshChat = () => ({
    id: Date.now(),
    title: "New Chat",
    messages: [],
  });

  const getSavedChats = () => {
    try {
      const savedChats = localStorage.getItem("ai_chats");
      if (!savedChats) return [createFreshChat()];

      const parsedChats = JSON.parse(savedChats);

      if (!Array.isArray(parsedChats) || parsedChats.length === 0) {
        return [createFreshChat()];
      }

      return parsedChats;
    } catch (error) {
      console.error("Failed to parse saved chats:", error);
      return [createFreshChat()];
    }
  };

  const getSavedActiveChatId = (initialChats) => {
    try {
      const savedActiveChatId = localStorage.getItem("ai_active_chat_id");

      if (savedActiveChatId) {
        const numericId = Number(savedActiveChatId);
        const exists = initialChats.some((chat) => chat.id === numericId);

        if (exists) return numericId;
      }

      return initialChats[0]?.id || createFreshChat().id;
    } catch (error) {
      console.error("Failed to parse active chat id:", error);
      return initialChats[0]?.id || createFreshChat().id;
    }
  };

  const generateChatTitle = (text) => {
    const cleanText = text.trim().replace(/\s+/g, " ");
    if (!cleanText) return "New Chat";

    const words = cleanText.split(" ");
    const firstWords = words.slice(0, 6).join(" ");

    if (firstWords.length <= 30) return firstWords;
    return `${firstWords.slice(0, 30).trim()}...`;
  };

  const initialChats = getSavedChats();

  const [userName, setUserName] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [chats, setChats] = useState(initialChats);
  const [activeChatId, setActiveChatId] = useState(getSavedActiveChatId(initialChats));

  useEffect(() => {
    localStorage.setItem("ai_chats", JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem("ai_active_chat_id", activeChatId);
  }, [activeChatId]);

  useEffect(() => {
    const savedUserName = localStorage.getItem("ai_user_name");
    if (savedUserName) {
      setUserName(savedUserName);
      setHasStarted(true);
    }
  }, []);

  const handleStartChat = (name) => {
    const cleanName = name.trim();
    if (!cleanName) return;

    localStorage.setItem("ai_user_name", cleanName);
    setUserName(cleanName);
    setHasStarted(true);
  };

  const createNewChat = () => {
    const newChat = createFreshChat();
    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
  };

  const deleteChat = (id) => {
    const updatedChats = chats.filter((chat) => chat.id !== id);

    if (updatedChats.length === 0) {
      const fallbackChat = createFreshChat();
      setChats([fallbackChat]);
      setActiveChatId(fallbackChat.id);
      return;
    }

    setChats(updatedChats);

    if (id === activeChatId) {
      setActiveChatId(updatedChats[0].id);
    }
  };

  const addMessage = (chatId, message) => {
    setChats((prevChats) =>
      prevChats.map((chat) => {
        if (chat.id !== chatId) return chat;

        const updatedMessages = [...chat.messages, message];
        let updatedTitle = chat.title;

        if (chat.title === "New Chat" && message.role === "user") {
          updatedTitle = generateChatTitle(message.text);
        }

        return {
          ...chat,
          title: updatedTitle,
          messages: updatedMessages,
        };
      })
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("ai_user_name");
    setUserName("");
    setHasStarted(false);
  };

  const handleResetApp = () => {
    const freshChat = createFreshChat();

    localStorage.removeItem("ai_user_name");
    localStorage.removeItem("ai_chats");
    localStorage.removeItem("ai_active_chat_id");

    setUserName("");
    setHasStarted(false);
    setChats([freshChat]);
    setActiveChatId(freshChat.id);
  };

  const activeChat =
    chats.find((chat) => chat.id === activeChatId) || chats[0] || createFreshChat();

  return hasStarted ? (
    <ChatPage
      userName={userName}
      chats={chats}
      activeChat={activeChat}
      activeChatId={activeChatId}
      setActiveChatId={setActiveChatId}
      createNewChat={createNewChat}
      deleteChat={deleteChat}
      addMessage={addMessage}
      onLogout={handleLogout}
      onResetApp={handleResetApp}
    />
  ) : (
    <IntroScreen onStart={handleStartChat} />
  );
}

export default App;