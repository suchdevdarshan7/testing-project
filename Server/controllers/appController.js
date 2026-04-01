import axios from "axios";

const NVIDIA_API_URL =
  process.env.NVIDIA_API_URL ||
  "https://integrate.api.nvidia.com/v1/chat/completions";
const NVIDIA_API_KEY = process.env.NVIDIA_API_KEY || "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";

if (!NVIDIA_API_KEY) {
  console.error(
    "❌ ERROR: NVIDIA_API_KEY is not defined!\n" +
      "Please ensure your .env file has NVIDIA_API_KEY set correctly.",
  );
} else {
  const keyTail = NVIDIA_API_KEY.slice(-10);
  console.log(`✅ NVIDIA API Key loaded (ends with: ...${keyTail})`);
}

const conversationHistory = {};
export const handleChat = async (req, res) => {
  try {
    const { message, userId = "default", conversationId } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }
    const convoId = conversationId || userId;
    if (!conversationHistory[convoId]) {
      conversationHistory[convoId] = [];
    }

    // Add user message to history
    conversationHistory[convoId].push({
      role: "user",
      content: message,
    });

    // Prepare payload for NVIDIA API
    const payload = {
      model: "qwen/qwen3.5-122b-a10b",
      messages: conversationHistory[convoId],
      max_tokens: 2048,
      temperature: 0.6,
      top_p: 0.95,
      stream: false,
      chat_template_kwargs: { enable_thinking: true },
    };

    if (!NVIDIA_API_KEY) {
      throw new Error(
        "NVIDIA_API_KEY is not configured. Please set it in your .env file.",
      );
    }

    const headers = {
      Authorization: `Bearer ${NVIDIA_API_KEY}`,
      Accept: "application/json",
      "Content-Type": "application/json",
    };

    console.log(`📡 Calling NVIDIA API: ${NVIDIA_API_URL}`);
    console.log(`🔐 Using API Key: ...${NVIDIA_API_KEY.slice(-10)}`);

    // Call NVIDIA API
    const response = await axios.post(NVIDIA_API_URL, payload, { headers });

    const assistantMessage = response.data.choices[0].message.content;

    // Add assistant response to history
    conversationHistory[convoId].push({
      role: "assistant",
      content: assistantMessage,
    });

    res.json({
      success: true,
      conversationId: convoId,
      message: message,
      response: assistantMessage,
      history: conversationHistory[convoId],
    });
  } catch (error) {
    console.error("❌ API Error Details:");
    console.error("Status:", error.response?.status);
    console.error("Data:", error.response?.data);
    console.error("Message:", error.message);

    // Provide specific error messages
    let errorDetails = error.response?.data || error.message;
    if (error.response?.status === 401) {
      errorDetails = {
        ...errorDetails,
        hint: "Authentication failed. Check that your NVIDIA_API_KEY is valid and not expired.",
      };
    }

    res.status(error.response?.status || 500).json({
      error: "Failed to process chat request",
      details: errorDetails,
    });
  }
};

export const getConversationHistory = (req, res) => {
  const { conversationId } = req.params;
  const history = conversationHistory[conversationId];

  if (!history) {
    return res.status(404).json({ error: "Conversation not found" });
  }

  res.json({
    success: true,
    conversationId,
    history,
  });
};

export const clearConversation = (req, res) => {
  const { conversationId } = req.params;

  if (conversationHistory[conversationId]) {
    delete conversationHistory[conversationId];
    res.json({ success: true, message: "Conversation cleared" });
  } else {
    res.status(404).json({ error: "Conversation not found" });
  }
};
