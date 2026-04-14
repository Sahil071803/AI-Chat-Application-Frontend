export const getTimeStamp = () => {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getAIResponseText = (data) => {
  const text = data?.reply?.trim() || data?.message?.trim();

  if (!text) {
    return "I received your message, but I could not generate a proper response.";
  }

  return text;
};

export const buildErrorMessage = (error) => {
  console.error("Full chat error:", error);

  if (error.message?.includes("too long")) {
    return "The server is taking too long to respond. Please try again.";
  }

  if (
    error.message?.includes("not reachable") ||
    error.message?.includes("server is running")
  ) {
    return "Backend is not reachable. Please make sure the server is running.";
  }

  if (error.message?.includes("Invalid request")) {
    return "Invalid request. Please check your input.";
  }

  if (error.message?.includes("not authorized")) {
    return "You are not authorized. Please log in again.";
  }

  if (error.message?.includes("Access denied")) {
    return "Access denied for this action.";
  }

  if (error.message?.includes("not found")) {
    return "Requested API endpoint was not found.";
  }

  if (error.message?.includes("Too many requests")) {
    return "Too many requests. Please wait a moment and try again.";
  }

  if (error.message?.includes("Server error")) {
    return "Server error occurred. Please try again later.";
  }

  return error.message || "Something went wrong. Please try again.";
};

export const generateChatTitle = (text) => {
  if (!text || !text.trim()) return "New Chat";

  const cleaned = text
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[^\w\s?]/g, "");

  const words = cleaned.split(" ").slice(0, 6).join(" ");

  return words.length > 32 ? `${words.slice(0, 32).trim()}...` : words;
};

export const createMessage = ({
  role,
  text,
  isError = false,
}) => {
  return {
    id: `m-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
    role,
    text,
    isError,
    timestamp: getTimeStamp(),
  };
};