export const sendMessageToAI = async ({ message, history = [] }) => {
  const API_BASE_URL = import.meta.env.VITE_API_URL;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 25000);

  try {
    console.log("API_BASE_URL:", API_BASE_URL);

    if (!API_BASE_URL) {
      throw new Error("VITE_API_URL is not defined.");
    }

    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message, history }),
      signal: controller.signal,
    });

    const rawText = await response.text();
    console.log("Raw server response:", rawText);

    let data = {};
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch {
      throw new Error("Server returned invalid JSON response.");
    }

    if (!response.ok) {
      throw new Error(data.message || `Server error: ${response.status}`);
    }

    if (!data.success) {
      throw new Error(data.message || data.reply || "Failed to get AI response");
    }

    return {
      success: true,
      reply: data.reply || "No reply received from AI.",
    };
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Request timed out. Please try again.");
    }

    throw new Error(error.message || "Network error");
  } finally {
    clearTimeout(timeoutId);
  }
};