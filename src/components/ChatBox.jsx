import { useEffect, useRef, useState } from "react";
import ChatInput from "./ChatInput";
import MessageBubble from "./MessageBubble";
import TypingDots from "./TypingDots";
import { sendMessageToAI } from "../api/chatApi";

function ChatBox({ activeChat, addMessage, activeChatId }) {
  const messages = activeChat?.messages || [];
  const messagesEndRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);

  const getTimestamp = () =>
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  const buildHistory = (chatMessages = []) => {
    return chatMessages.map((msg) => ({
      role: msg.role === "ai" ? "assistant" : "user",
      text: msg.text,
    }));
  };

  const handleSend = async (text) => {
    const trimmedText = text.trim();

    if (!trimmedText || isLoading || !activeChatId) return;

    const currentMessages = activeChat?.messages || [];

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmedText,
      timestamp: getTimestamp(),
    };

    addMessage(activeChatId, userMessage);
    setIsLoading(true);

    try {
      const updatedMessages = [...currentMessages, userMessage];
      const history = buildHistory(updatedMessages);

      const data = await sendMessageToAI({
        message: trimmedText,
        history,
      });

      const aiMessage = {
        id: `ai-${Date.now()}`,
        role: "ai",
        text: data.reply,
        timestamp: getTimestamp(),
      };

      addMessage(activeChatId, aiMessage);
    } catch (error) {
      const errorMessage = {
        id: `error-${Date.now()}`,
        role: "ai",
        text: error.message || "Something went wrong.",
        isError: true,
        timestamp: getTimestamp(),
      };

      addMessage(activeChatId, errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex h-full min-w-0 flex-col">
      <div className="flex-1 overflow-y-auto px-3 py-3 sm:px-4 md:px-8 md:py-4">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center px-4 text-center text-slate-400">
            <div className="mb-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-cyan-300 sm:text-sm">
              Nexa AI
            </div>
            <h2 className="mb-2 text-xl font-semibold text-white sm:text-2xl">
              Ask anything
            </h2>
            <p className="max-w-md text-sm leading-6 sm:leading-7">
              Start a smart conversation with Nexa AI, your intelligent chat assistant.
            </p>
          </div>
        ) : (
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-3 sm:gap-4">
            {messages.map((msg, index) => (
              <MessageBubble
                key={msg.id || `${msg.timestamp}-${index}`}
                role={msg.role}
                text={msg.text}
                timestamp={msg.timestamp}
                isError={msg.isError}
              />
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-white/10 px-4 py-3 text-slate-300 sm:rounded-3xl">
                  <TypingDots />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="border-t border-white/10 p-3 sm:p-4 md:px-8">
        <div className="mx-auto w-full max-w-4xl">
          <ChatInput onSend={handleSend} disabled={isLoading} />
        </div>
      </div>
    </div>
  );
}

export default ChatBox;