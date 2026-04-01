import React, { useState, useRef, useEffect } from "react";
import "./ChatComponent.css";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const API_BASE = "http://localhost:5000";

const MessageContent = ({ content }) => {
  const [copied, setCopied] = useState(false);

  const codeBlockRegex = /```[\w]*[\n\r]/;
  const hasMarkdown =
    codeBlockRegex.test(content) ||
    content.includes("#") ||
    content.includes("**");

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (hasMarkdown) {
    return (
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "");
            const language = match ? match[1] : "javascript";
            const code = String(children).replace(/\n$/, "");

            return !inline ? (
              <div className="code-block-wrapper">
                <div className="code-block-header">
                  <span className="code-language">{language}</span>
                  <button
                    className="copy-button"
                    onClick={() => copyToClipboard(code)}
                    title="Copy code"
                  >
                    {copied ? "✓ Copied!" : "📋 Copy"}
                  </button>
                </div>
                <SyntaxHighlighter
                  style={dracula}
                  language={language}
                  PreTag="div"
                  customStyle={{
                    margin: "0",
                    borderRadius: "0 0 8px 8px",
                    fontSize: "13px",
                    padding: "12px",
                  }}
                  {...props}
                >
                  {code}
                </SyntaxHighlighter>
              </div>
            ) : (
              <code className="inline-code" {...props}>
                {children}
              </code>
            );
          },
          h1: ({ children }) => <h2 className="message-h2">{children}</h2>,
          h2: ({ children }) => <h3 className="message-h3">{children}</h3>,
          h3: ({ children }) => <h4 className="message-h4">{children}</h4>,
          ul: ({ children }) => <ul className="message-ul">{children}</ul>,
          ol: ({ children }) => <ol className="message-ol">{children}</ol>,
          li: ({ children }) => <li className="message-li">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="message-blockquote">{children}</blockquote>
          ),
          table: ({ children }) => (
            <div className="table-wrapper">
              <table className="message-table">{children}</table>
            </div>
          ),
          th: ({ children }) => <th className="message-th">{children}</th>,
          td: ({ children }) => <td className="message-td">{children}</td>,
          a: ({ children, href }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="message-link"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    );
  }

  return <p className="message-text">{content}</p>;
};

export default function ChatComponent() {
  const [messages, setMessages] = useState([
    {
      type: "assistant",
      content:
        "👋 Welcome! I'm your AI Assistant powered by NVIDIA. Ask me anything – coding, math, writing, brainstorming, or just chat!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId] = useState("chat_" + Date.now());
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const suggestedPrompts = [
    "🚀 Write a React component",
    "🎨 Design ideas for a website",
    "🔧 Explain JavaScript promises",
    "📊 Create a Python function",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const sendMessage = async (messageText = null) => {
    const finalMessage = messageText || input.trim();
    if (!finalMessage || isLoading) return;

    setInput("");
    setMessages((prev) => [
      ...prev,
      { type: "user", content: finalMessage, timestamp: new Date() },
    ]);
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: finalMessage,
          conversationId,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          type: "assistant",
          content: data.response,
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          type: "assistant",
          content: `❌ Error: ${error.message}`,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    if (confirm("Clear all messages? This cannot be undone.")) {
      setMessages([
        {
          type: "assistant",
          content:
            "👋 Chat cleared! Let's start fresh. What can I help you with?",
          timestamp: new Date(),
        },
      ]);
    }
  };

  const isEmptyChat = messages.length <= 1;

  return (
    <div className="chat-layout">
      {/* Sidebar */}
      <aside className={`chat-sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <h2>💬 Chat History</h2>
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            title="Toggle sidebar"
          >
            {sidebarOpen ? "✕" : "☰"}
          </button>
        </div>
        <div className="sidebar-content">
          <button
            className="new-chat-btn"
            onClick={() => window.location.reload()}
          >
            ➕ New Chat
          </button>
          <button className="clear-chat-btn" onClick={clearChat}>
            🗑️ Clear Chat
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="chat-main">
        {/* Header */}
        <header className="chat-header">
          <div className="header-content">
            <button
              className="menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              title="Toggle sidebar"
            >
              ☰
            </button>
            <div className="header-title">
              <h1>🤖 AI Assistant</h1>
              <p>Powered by NVIDIA</p>
            </div>
            <div className="header-status">
              <span
                className={`status-dot ${isLoading ? "loading" : "online"}`}
              ></span>
              <span>{isLoading ? "Thinking..." : "Online"}</span>
            </div>
          </div>
        </header>

        {/* Messages Container */}
        <div className="messages-container">
          {isEmptyChat && (
            <div className="empty-state">
              <div className="empty-icon">🚀</div>
              <h2>Welcome to AI Assistant</h2>
              <p>Start a conversation or try a suggested prompt below</p>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div key={idx} className={`message message-${msg.type}`}>
              <div className="message-avatar">
                {msg.type === "user" ? "👤" : "🤖"}
              </div>
              <div className="message-bubble">
                <div className="message-content">
                  <MessageContent content={msg.content} />
                </div>
                <span className="message-time">
                  {msg.timestamp?.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="message message-assistant">
              <div className="message-avatar">🤖</div>
              <div className="message-bubble">
                <div className="typing-animation">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts - Only show when empty */}
        {isEmptyChat && !isLoading && (
          <div className="suggested-prompts">
            {suggestedPrompts.map((prompt, idx) => (
              <button
                key={idx}
                className="prompt-button"
                onClick={() => sendMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Input Area */}
        <div className="input-area">
          <div className="input-wrapper">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message... (Shift+Enter for new line)"
              disabled={isLoading}
              rows="1"
              className="message-input"
            />
            <button
              className={`send-button ${
                !input.trim() || isLoading ? "disabled" : ""
              }`}
              onClick={() => sendMessage()}
              disabled={!input.trim() || isLoading}
              title={isLoading ? "Waiting for response..." : "Send message"}
            >
              {isLoading ? "⏳" : "➤"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
