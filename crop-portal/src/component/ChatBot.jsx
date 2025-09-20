import React, { useState } from "react";
import { IoIosSend } from "react-icons/io";
import ReactMarkdown from "react-markdown";

export default function ChatBot() {
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleUserInput = (e) => setUserInput(e.target.value);

  const handleSubmit = async () => {
    if (!userInput.trim()) return;
    setIsLoading(true);
    setMessages([...messages, { type: "user", text: userInput }]);
    try {
      // Mock response - replace with your actual AI API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      const response = `Mock AI response to: "${userInput}"`;
      setMessages(msgs => ([...msgs, { type: "bot", text: response }]));
      setUserInput('');
    } catch (e) {
      setMessages(msgs => ([...msgs, { type: "system", text: "Error! Try again." }]));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`chat-message ${msg.type}`}>
            <ReactMarkdown>{msg.text}</ReactMarkdown>
          </div>
        ))}
        {isLoading && <div className="chat-message system">Generating response...</div>}
      </div>
      <div className="chatbot-input-area">
        <input
          value={userInput}
          onChange={handleUserInput}
          onKeyDown={handleKeyDown}
          placeholder="Ask something..."
        />
        <button onClick={handleSubmit}>
          <IoIosSend />
        </button>
      </div>
    </div>
  );
}
