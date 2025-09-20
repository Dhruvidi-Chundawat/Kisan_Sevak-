import React, { useState } from "react";
import { IoIosSend } from "react-icons/io";
import ReactMarkdown from "react-markdown";
import { generateContent } from "../Model"; // Changed from "../pages/Model"

export default function ChatBot() {
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleUserInput = (e) => setUserInput(e.target.value);

  const handleSubmit = async () => {
    if (!userInput.trim()) return;
    
    const currentInput = userInput;
    setUserInput('');
    setIsLoading(true);
    
    setMessages(prevMessages => [
      ...prevMessages, 
      { type: "user", text: currentInput }
    ]);

    try {
      const response = await generateContent(currentInput);
      setMessages(prevMessages => [
        ...prevMessages,
        { type: "bot", text: response }
      ]);
    } catch (error) {
      console.error("Error generating response:", error);
      setMessages(prevMessages => [
        ...prevMessages,
        { type: "system", text: "Error generating response. Please try again." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleClear = () => {
    setMessages([]);
    setUserInput('');
    setIsLoading(false);
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <h2>AI Chatbot</h2>
        <button onClick={handleClear} className="clear-btn">
          Clear Chat
        </button>
      </div>
      
      <div className="chatbot-messages">
        {messages.length === 0 ? (
          <div className="welcome-message">
            <h3>Welcome to AI Chat!</h3>
            <p>Ask me anything and I'll help you out.</p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} className={`chat-message ${msg.type}`}>
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            </div>
          ))
        )}
        {isLoading && (
          <div className="chat-message system">
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
            Generating response...
          </div>
        )}
      </div>
      
      <div className="chatbot-input-area">
        <input
          value={userInput}
          onChange={handleUserInput}
          onKeyDown={handleKeyDown}
          placeholder="Ask something..."
          disabled={isLoading}
        />
        <button onClick={handleSubmit} disabled={isLoading || !userInput.trim()}>
          <IoIosSend />
        </button>
      </div>
    </div>
  );
}
