import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ChatBox from "../components/ChatBox";

function ChatPage({
  userName,
  chats,
  activeChat,
  activeChatId,
  setActiveChatId,
  createNewChat,
  deleteChat,
  addMessage,
  onLogout,
  onResetApp,
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSelectChat = (chatId) => {
    setActiveChatId(chatId);
    setIsSidebarOpen(false);
  };

  const handleCreateNewChat = () => {
    createNewChat();
    setIsSidebarOpen(false);
  };

  return (
    <div className="h-screen overflow-hidden bg-slate-950 text-white">
      <div className="flex h-full overflow-hidden">
        {/* Desktop Sidebar */}
        <div className="hidden h-full md:flex">
          <Sidebar
            userName={userName}
            chats={chats}
            activeChatId={activeChatId}
            setActiveChatId={handleSelectChat}
            createNewChat={handleCreateNewChat}
            deleteChat={deleteChat}
            onLogout={onLogout}
            onResetApp={onResetApp}
          />
        </div>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsSidebarOpen(false)}
            />
            <div className="relative z-10 h-full w-[85%] max-w-[320px]">
              <Sidebar
                userName={userName}
                chats={chats}
                activeChatId={activeChatId}
                setActiveChatId={handleSelectChat}
                createNewChat={handleCreateNewChat}
                deleteChat={deleteChat}
                onLogout={onLogout}
                onResetApp={onResetApp}
              />
            </div>
          </div>
        )}

        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Header
            userName={userName}
            onOpenSidebar={() => setIsSidebarOpen(true)}
          />

          <div className="flex-1 overflow-hidden">
            <ChatBox
              activeChat={activeChat}
              addMessage={addMessage}
              activeChatId={activeChatId}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default ChatPage;