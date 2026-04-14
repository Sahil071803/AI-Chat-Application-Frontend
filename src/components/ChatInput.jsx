import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import EmojiPicker from "emoji-picker-react";

function ChatInput({ onSend, disabled = false }) {
  const [input, setInput] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const pickerRef = useRef(null);
  const emojiButtonRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedInput = input.trim();
    if (!trimmedInput || disabled) return;

    onSend(trimmedInput);
    setInput("");
    setShowEmojiPicker(false);
  };

  const handleEmojiClick = (emojiData) => {
    if (disabled) return;
    setInput((prev) => prev + emojiData.emoji);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target) &&
        emojiButtonRef.current &&
        !emojiButtonRef.current.contains(event.target)
      ) {
        setShowEmojiPicker(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative">
      {showEmojiPicker && !disabled && (
        <motion.div
          ref={pickerRef}
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.2 }}
          className="absolute bottom-20 left-0 z-50 max-w-[95vw] overflow-hidden rounded-2xl border border-white/10 shadow-2xl md:rounded-[24px]"
        >
          <EmojiPicker
            onEmojiClick={handleEmojiClick}
            theme="dark"
            lazyLoadEmojis={true}
            width="100%"
          />
        </motion.div>
      )}

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 p-2 shadow-2xl backdrop-blur-2xl md:gap-3 md:rounded-[28px] md:p-3"
      >
        <button
          ref={emojiButtonRef}
          type="button"
          onClick={() => !disabled && setShowEmojiPicker((prev) => !prev)}
          disabled={disabled}
          className="rounded-full bg-white/5 px-3 py-2 text-lg transition hover:scale-105 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50 md:text-xl"
          title="Open emoji picker"
        >
          😊
        </button>

        <input
          type="text"
          placeholder={disabled ? "AI is thinking..." : "Message AI..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={disabled}
          className="min-w-0 flex-1 bg-transparent px-1 py-2 text-sm text-white outline-none placeholder:text-slate-400 disabled:cursor-not-allowed disabled:opacity-60 md:px-2 md:py-3 md:text-base"
        />

        <motion.button
          type="submit"
          whileTap={!disabled ? { scale: 0.96 } : {}}
          whileHover={!disabled ? { scale: 1.03 } : {}}
          disabled={disabled || !input.trim()}
          className="shrink-0 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50 md:px-5 md:py-2.5 md:text-base"
        >
          {disabled ? "..." : "Send"}
        </motion.button>
      </motion.form>
    </div>
  );
}

export default ChatInput;