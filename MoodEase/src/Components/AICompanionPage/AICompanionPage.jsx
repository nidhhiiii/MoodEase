import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import './AICompanionPage.css';

function AICompanionPage() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hi there! I'm Aura, your AI wellness buddy. What's on your mind today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
  e.preventDefault();

  if (!input.trim()) return;

  const userInput = input;

  // add user message immediately
  setMessages((prev) => [...prev, { role: "user", text: userInput }]);
  setInput("");
  setIsLoading(true);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: userInput }),
    });

    // 👇 log response in browser console for debugging
    console.log("Raw response:", response);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Parsed data:", data);

    if (data.reply) {
      setMessages((prev) => [...prev, { role: "ai", text: data.reply }]);
    } else {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "⚠️ Server gave no reply field." },
      ]);
    }
  } catch (error) {
    console.error("Error fetching AI response:", error);
    setMessages((prev) => [
      ...prev,
      { role: "ai", text: "⚠️ Something went wrong. Please try again." },
    ]);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="ai-page">
      {/* Header */}
      <div style={{marginTop:"100px"}} className="ai-header">
        <h1 className="ai-title">Chat with Aura</h1>
        <p className="ai-subtitle">Your personal AI wellness buddy, always here to listen.</p>
      </div>

      {/* Chat Area */}
      <div className="chat-area">
        {messages.map((msg, index) => (
          <div key={index} className={`chat-message ${msg.role === 'user' ? 'user-message' : 'ai-message'}`}>
            {msg.role === 'ai' && (
              <div className="ai-bubble-container">
                <div className="ai-avatar">
                  <Sparkles className="ai-icon" />
                </div>
                <div className="ai-bubble">
                  <p>{msg.text}</p>
                </div>
              </div>
            )}
            {msg.role === 'user' && (
              <div className="user-bubble-container">
                <div className="user-bubble">
                  <p>{msg.text}</p>
                </div>
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="chat-message ai-message">
            <div className="ai-bubble-container">
              <div className="ai-avatar">
                <Sparkles className="ai-icon" />
              </div>
              <div className="ai-bubble typing">
                <span>Aura is typing...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="chat-input-form">
        <div className="chat-input-container">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Say hello to Aura..."
            className="chat-input"
            disabled={isLoading}
          />
          <button type="submit" className="chat-send-btn" disabled={isLoading}>
            <Send className="send-icon" />
          </button>
        </div>
      </form>
    </div>
  );
}

export default AICompanionPage;
