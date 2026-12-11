import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiX, FiSend, FiMinus, FiZap, FiCpu } from "react-icons/fi";
import "./ChatWidget.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");



const starterPrompts = [
  "Tell me about Shahbaz.",
  "What projects has he built?",
  "What are his technical skills?",
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  async function sendMessage(value = input) {
    const question = value.trim();
    if (!question || isLoading) return;

    const history = messages
      .filter((message) => message.content.trim())
      .map(({ role, content }) => ({ role, content }));

    setMessages((current) => [
      ...current,
      { role: "user", content: question },
      { role: "assistant", content: "" },
    ]);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history }),
      });

      if (!response.ok) {
        const detail = await response.text();
        throw new Error(`API error ${response.status}: ${detail.slice(0, 180)}`);
      }
      if (!response.body) throw new Error("Streaming response is unavailable.");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let streamError = "";

      const appendContent = (content) => {
        setMessages((current) => {
          const next = [...current];
          const last = next.length - 1;
          if (last >= 0 && next[last].role === "assistant") {
            next[last] = { ...next[last], content: next[last].content + content };
          }
          return next;
        });
      };

      const processEvent = (event) => {
        const dataLine = event.split(/\r?\n/).find((line) => line.startsWith("data:"));
        if (!dataLine) return;
        const data = dataLine.slice(5).trim();
        if (!data || data === "[DONE]") return;
        try {
          const parsed = JSON.parse(data);
          if (parsed.error) streamError = parsed.error;
          if (parsed.content) appendContent(parsed.content);
        } catch {
          // Ignore malformed/incomplete SSE frames; the remaining bytes are buffered.
        }
      };

      while (true) {
        const { done, value: chunk } = await reader.read();
        buffer += decoder.decode(chunk || new Uint8Array(), { stream: !done });
        const events = buffer.split(/\r?\n\r?\n/);
        buffer = events.pop() || "";
        events.forEach(processEvent);
        if (done) break;
      }
      if (buffer.trim()) processEvent(buffer);
      if (streamError) throw new Error(streamError);
    } catch (err) {
      console.error("Portfolio chatbot error:", err);
      setError(err.message || "Unable to connect to the AI assistant.");
      setMessages((current) => {
        const next = [...current];
        const last = next.length - 1;
        if (last >= 0 && next[last].role === "assistant" && !next[last].content) {
          next.pop();
        }
        return next;
      });
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  return (
    <div className="portfolio-chat" aria-live="polite">
      {isOpen && (
        <section className="portfolio-chat__panel" aria-label="Chat with Shahbaz's AI assistant">
          <header className="portfolio-chat__header">
            <div className="portfolio-chat__identity">
              <span className="portfolio-chat__avatar"><FiCpu size={20} /></span>
              <span>
                <strong>Chat with my AI</strong>
                <small><i /> AI assistant · Usually replies instantly</small>
              </span>
            </div>
            <div className="portfolio-chat__actions">
              <button type="button" onClick={() => setIsOpen(false)} aria-label="Minimize chat">
                <FiMinus size={17} />
              </button>
              <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat">
                <FiX size={19} />
              </button>
            </div>
          </header>

          <div className="portfolio-chat__messages">
            {messages.length === 0 ? (
              <div className="portfolio-chat__welcome">
                <span className="portfolio-chat__welcome-icon"><FiZap size={21} /></span>
                <h3>Hi! I'm Shahbaz's AI assistant.</h3>
                <p>Ask me about his skills, projects, education, or experience.</p>
                <div className="portfolio-chat__suggestions">
                  {starterPrompts.map((prompt) => (
                    <button key={prompt} type="button" onClick={() => sendMessage(prompt)} disabled={isLoading}>
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
                <div className={`portfolio-chat__message portfolio-chat__message--${message.role}`} key={`${index}-${message.role}`}>
                  {message.role === "assistant" && <span className="portfolio-chat__message-avatar"><FiCpu size={15} /></span>}
                  <div className="portfolio-chat__bubble">
  {message.role === "assistant" ? (
    <ReactMarkdown remarkPlugins={[remarkGfm]}>
      {message.content || (isLoading && index === messages.length - 1 ? "Thinking…" : "")}
    </ReactMarkdown>
  ) : (
    message.content
  )}

  {isLoading && index === messages.length - 1 && message.role === "assistant" && message.content && (
    <span className="portfolio-chat__cursor">▍</span>
  )}
</div>
                </div>
              ))
            )}
            {error && <p className="portfolio-chat__error">{error}</p>}
            <div ref={endRef} />
          </div>

          <form className="portfolio-chat__composer" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask me anything..."
              aria-label="Your message"
              maxLength={4000}
              disabled={isLoading}
            />
            <button type="submit" aria-label="Send message" disabled={!input.trim() || isLoading}>
              <FiSend size={17} />
            </button>
          </form>
          <p className="portfolio-chat__disclaimer">AI answers are based on Shahbaz's portfolio information.</p>
        </section>
      )}

      {!isOpen && (
        <div className="portfolio-chat__launcher-wrap">
          <div className="portfolio-chat__teaser">Hi! Have a question about my work?</div>
          <button
            type="button"
            className="portfolio-chat__launcher"
            onClick={() => setIsOpen(true)}
            aria-label="Open AI portfolio chat"
          >
            <FiMessageCircle size={23} />
            <span>Chat with my AI</span>
          </button>
        </div>
      )}
    </div>
  );
}
