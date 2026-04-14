import { motion } from "framer-motion";

function MessageBubble({ role, text, timestamp, isError }) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div className="flex max-w-[75%] flex-col">
        <div
          className={`rounded-3xl px-4 py-3 text-sm leading-7 whitespace-pre-wrap break-words ${
            isUser
              ? "bg-cyan-400 text-slate-950"
              : isError
              ? "bg-red-500/20 text-red-300 border border-red-400/30"
              : "bg-white/10 text-white"
          }`}
        >
          {text}
        </div>

        {/* Timestamp */}
        <span
          className={`mt-1 text-xs text-slate-400 ${
            isUser ? "text-right" : "text-left"
          }`}
        >
          {timestamp}
        </span>
      </div>
    </motion.div>
  );
}

export default MessageBubble;