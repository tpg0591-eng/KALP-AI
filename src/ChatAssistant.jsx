
import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Plus,
  User,
  Sparkles,
  Copy,
  Trash2,
  Mic,
  Image,
  Paperclip
} from 'lucide-react';

export default function ChatAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'नमस्ते! मैं KALP AI Assistant हूँ। आप मुझसे कुछ भी पूछ सकते हैं। मैं आपकी मदद करने के लिए तैयार हूँ।'
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages]);

  const sendMessage = (event) => {
    event.preventDefault();

    const text = input.trim();

    if (!text || loading) return;

    setMessages(previous => [
      ...previous,
      {
        role: 'user',
        text
      }
    ]);

    setInput('');
    setLoading(true);

    setTimeout(() => {
      setMessages(previous => [
        ...previous,
        {
          role: 'assistant',
          text: 'आपका संदेश मिल गया है। वास्तविक AI जवाब पाने के लिए KALP AI को AI API से कनेक्ट करना बाकी है।'
        }
      ]);

      setLoading(false);
    }, 700);
  };

  const newChat = () => {
    setMessages([
      {
        role: 'assistant',
        text: 'नमस्ते! नई बातचीत शुरू करें। मैं आपकी किस प्रकार मदद कर सकता हूँ?'
      }
    ]);
    setInput('');
  };

  const copyMessage = (text) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="chat-assistant">

      <aside className="chat-sidebar">

        <div className="chat-logo">
          <div className="chat-logo-icon">
            <Sparkles size={23} />
          </div>

          <div>
            <h2>KALP AI</h2>
            <span>AI Assistant</span>
          </div>
        </div>

        <button
          className="chat-new-btn"
          onClick={newChat}
        >
          <Plus size={18} />
          New Chat
        </button>

        <div className="chat-sidebar-title">
          YOUR ASSISTANT
        </div>

        <div className="chat-sidebar-item">
          <Bot size={18} />
          AI Conversation
        </div>

        <div className="chat-sidebar-bottom">
          <Sparkles size={17} />
          <span>KALP AI Studio</span>
        </div>

      </aside>

      <main className="chat-main">

        <header className="chat-header">
          <div>
            <h2>AI Assistant</h2>
            <p>Your intelligent creative companion</p>
          </div>

          <button
            className="chat-clear-btn"
            onClick={clearChat}
          >
            <Trash2 size={17} />
            Clear
          </button>
        </header>

        <section className="chat-messages">

          {messages.length === 0 && (
            <div className="chat-welcome">
              <div className="chat-welcome-icon">
                <Sparkles size={35} />
              </div>

              <h1>How can I help you?</h1>

              <p>
                Ask questions, explore ideas and get creative.
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`chat-message ${
                message.role === 'user'
                  ? 'user-message'
                  : 'assistant-message'
              }`}
            >

              <div className="chat-avatar">
                {message.role === 'user'
                  ? <User size={19} />
                  : <Bot size={19} />
                }
              </div>

              <div className="chat-message-content">

                <strong>
                  {message.role === 'user'
                    ? 'You'
                    : 'KALP AI'
                  }
                </strong>

                <p>{message.text}</p>

                {message.role === 'assistant' && (
                  <button
                    className="chat-copy-btn"
                    onClick={() => copyMessage(message.text)}
                    title="Copy message"
                  >
                    <Copy size={15} />
                    Copy
                  </button>
                )}

              </div>

            </div>
          ))}

          {loading && (
            <div className="chat-loading">
              KALP AI is preparing a response...
            </div>
          )}

          <div ref={bottomRef} />

        </section>

        <footer className="chat-footer">

          <form
            className="chat-input-box"
            onSubmit={sendMessage}
          >

            <button
              type="button"
              className="chat-attachment-btn"
              title="Attachment feature coming soon"
            >
              <Paperclip size={19} />
            </button>

            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Message KALP AI..."
            />

            <button
              type="button"
              className="chat-attachment-btn"
              title="Image feature coming soon"
            >
              <Image size={19} />
            </button>

            <button
              type="button"
              className="chat-attachment-btn"
              title="Voice feature coming soon"
            >
              <Mic size={19} />
            </button>

            <button
              type="submit"
              className="chat-send-btn"
              disabled={!input.trim() || loading}
            >
              <Send size={19} />
            </button>

          </form>

          <p className="chat-disclaimer">
            KALP AI Assistant · AI API connection required for real AI replies
          </p>

        </footer>

      </main>

    </div>
  );
}
