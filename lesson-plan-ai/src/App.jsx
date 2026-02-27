import { useState, useRef, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ChatInput from "./components/ChatInput";
import ReactMarkdown from "react-markdown";
import "./styles/style.css";

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function App() {
  const [conversations, setConversations] = useState([]);
  const [activeConvId, setActiveConvId] = useState(null);
  const messagesEndRef = useRef(null);

  const activeConv = conversations.find((c) => c.id === activeConvId);
  const messages = activeConv ? activeConv.messages : [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleNewChat = () => {
    setActiveConvId(null);
  };

  const handleSend = async ({ subject, topic, grade, duration }) => {
    const userMessage = {
      id: generateId(),
      role: "user",
      content: `**Subject:** ${subject}\n**Topic:** ${topic}\n**Grade:** ${grade}\n**Duration:** ${duration}`,
    };

    let convId = activeConvId;
    let updatedConversations;

    if (!convId) {
      // Create new conversation
      convId = generateId();
      const newConv = {
        id: convId,
        title: `${subject} — ${topic}`,
        messages: [userMessage],
      };
      updatedConversations = [newConv, ...conversations];
      setConversations(updatedConversations);
      setActiveConvId(convId);
    } else {
      updatedConversations = conversations.map((c) =>
        c.id === convId
          ? { ...c, messages: [...c.messages, userMessage] }
          : c
      );
      setConversations(updatedConversations);
    }

    // Add loading message
    const loadingMsg = {
      id: generateId(),
      role: "assistant",
      content: "",
      loading: true,
    };
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? { ...c, messages: [...c.messages.filter(m => m.id !== userMessage.id), userMessage, loadingMsg] }
          : c
      )
    );

    try {
      const response = await fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, topic, grade, duration }),
      });

      const data = await response.json();

      const assistantMsg = {
        id: generateId(),
        role: "assistant",
        content: data.output || data.error || "Something went wrong.",
      };

      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? {
                ...c,
                messages: c.messages
                  .filter((m) => !m.loading)
                  .concat(assistantMsg),
              }
            : c
        )
      );
    } catch (err) {
      const errorMsg = {
        id: generateId(),
        role: "assistant",
        content: "⚠ Failed to connect to the server. Please make sure the backend is running.",
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? {
                ...c,
                messages: c.messages.filter((m) => !m.loading).concat(errorMsg),
              }
            : c
        )
      );
    }
  };

  return (
    <div className="layout">
      <Sidebar
        conversations={conversations}
        activeId={activeConvId}
        onSelect={setActiveConvId}
        onNewChat={handleNewChat}
      />

      <main className="main">
        {/* Chat Messages Area */}
        <div className="chat-area">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome__icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h1 className="welcome__title">What lesson can I help you create?</h1>
              <p className="welcome__subtitle">
                Enter a subject, topic, grade level, and duration below to generate a detailed lesson plan.
              </p>

              <div className="welcome__suggestions">
                <button
                  className="suggestion-chip"
                  onClick={() =>
                    handleSend({
                      subject: "Mathematics",
                      topic: "Fractions",
                      grade: "5",
                      duration: "40 minutes",
                    })
                  }
                >
                  <span className="suggestion-chip__icon">📐</span>
                  <div>
                    <strong>Math — Fractions</strong>
                    <p>Grade 5, 40 minutes</p>
                  </div>
                </button>
                <button
                  className="suggestion-chip"
                  onClick={() =>
                    handleSend({
                      subject: "Science",
                      topic: "Solar System",
                      grade: "4",
                      duration: "45 minutes",
                    })
                  }
                >
                  <span className="suggestion-chip__icon">🪐</span>
                  <div>
                    <strong>Science — Solar System</strong>
                    <p>Grade 4, 45 minutes</p>
                  </div>
                </button>
                <button
                  className="suggestion-chip"
                  onClick={() =>
                    handleSend({
                      subject: "English",
                      topic: "Creative Writing",
                      grade: "6",
                      duration: "40 minutes",
                    })
                  }
                >
                  <span className="suggestion-chip__icon">✍️</span>
                  <div>
                    <strong>English — Creative Writing</strong>
                    <p>Grade 6, 40 minutes</p>
                  </div>
                </button>
                <button
                  className="suggestion-chip"
                  onClick={() =>
                    handleSend({
                      subject: "History",
                      topic: "Ancient Egypt",
                      grade: "7",
                      duration: "45 minutes",
                    })
                  }
                >
                  <span className="suggestion-chip__icon">🏛️</span>
                  <div>
                    <strong>History — Ancient Egypt</strong>
                    <p>Grade 7, 45 minutes</p>
                  </div>
                </button>
              </div>
            </div>
          ) : (
            <div className="messages">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`message ${msg.role === "user" ? "message--user" : "message--assistant"}`}
                >
                  <div className="message__avatar">
                    {msg.role === "user" ? (
                      <div className="avatar avatar--user">U</div>
                    ) : (
                      <div className="avatar avatar--ai">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="message__content">
                    <div className="message__name">
                      {msg.role === "user" ? "You" : "EduGenie"}
                    </div>
                    {msg.loading ? (
                      <div className="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    ) : (
                      <div className="message__text">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <ChatInput onSend={handleSend} />
      </main>
    </div>
  );
}

export default App;