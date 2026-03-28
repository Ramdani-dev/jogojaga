import { useState, useRef, useEffect } from "react";
import { sendMessage } from "../services/geminiService";

export default function GeminiChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Sugeng rawuh! 🙏 Saya Abdi Dalem Digital, siap membantu Anda menjelajahi kebudayaan unik Yogyakarta. Silakan bertanya apa saja!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await sendMessage(trimmed);
      setMessages((prev) => [...prev, { role: "bot", text: response }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: err.message || "Mohon maaf, terjadi kendala. Silakan coba lagi nanti.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    "Apa itu Sumbu Filosofi?",
    "Ceritakan tentang Batik Larangan",
    "Rangkum budaya Yogyakarta",
  ];

  return (
    <>
      {/* FAB Button */}
      <button
        className="chat-fab"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Buka chat"
        title="Tanya Abdi Dalem Digital"
      >
        {isOpen ? "✕" : "💬"}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-avatar">☸</div>
            <div className="chat-header-info">
              <h4>Abdi Dalem Digital</h4>
              <span>Asisten Budaya Yogyakarta • AI</span>
            </div>
            <button
              className="chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup chat"
            >
              ✕
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-bubble ${msg.role}`}>
                {msg.text.split("\n").map((line, j) => (
                  <span key={j}>
                    {line}
                    {j < msg.text.split("\n").length - 1 && <br />}
                  </span>
                ))}
              </div>
            ))}

            {isLoading && (
              <div className="chat-bubble bot typing">
                <span />
                <span />
                <span />
              </div>
            )}

            {messages.length === 1 && !isLoading && (
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {quickQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setInput(q);
                      setTimeout(() => {
                        setInput(q);
                        handleSendQuick(q);
                      }, 100);
                    }}
                    style={{
                      background: "rgba(200, 169, 81, 0.08)",
                      border: "1px solid rgba(200, 169, 81, 0.2)",
                      borderRadius: "12px",
                      padding: "8px 14px",
                      color: "var(--emas-keraton)",
                      fontSize: "0.82rem",
                      cursor: "pointer",
                      textAlign: "left",
                      fontFamily: "var(--font-body)",
                      transition: "var(--transition-fast)",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = "var(--emas-keraton)";
                      e.target.style.background = "rgba(200, 169, 81, 0.12)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = "rgba(200, 169, 81, 0.2)";
                      e.target.style.background = "rgba(200, 169, 81, 0.08)";
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-area">
            <input
              ref={inputRef}
              className="chat-input"
              type="text"
              placeholder="Tanyakan tentang budaya Yogyakarta..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
            />
            <button
              className="chat-send"
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              aria-label="Kirim pesan"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );

  async function handleSendQuick(text) {
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setIsLoading(true);
    try {
      const response = await sendMessage(text);
      setMessages((prev) => [...prev, { role: "bot", text: response }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: err.message || "Mohon maaf, terjadi kendala. 🙏" },
      ]);
    } finally {
      setIsLoading(false);
    }
  }
}
