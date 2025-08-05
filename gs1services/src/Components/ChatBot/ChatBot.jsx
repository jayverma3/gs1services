import React, { useState, useEffect, useRef } from "react";
import "./ChatBot.css";
import RobotIcon from "../../../g1logosvg.ico";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! How can I help you today?", sender: "bot" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;

    const newMessages = [...messages, { text: inputValue, sender: "user" }];
    setMessages(newMessages);
    setInputValue("");

    // ** AI INTEGRATION POINT **
    // You can integrate your AI logic here.
    // For example, make an API call to your AI service with the `inputValue`.
    // The function `getAIResponse` is a placeholder for this logic.
    const aiResponse = await getAIResponse(inputValue);

    setMessages((currentMessages) => [
      ...currentMessages,
      { text: aiResponse, sender: "bot" },
    ]);
  };

  // ** Placeholder for AI response logic **
  // Replace this function with your actual AI API call.
  const getAIResponse = async (message) => {
    try {
      const response = await fetch(
        "https://api-inference.huggingface.co/models/microsoft/DialoGPT-large",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "microsoft/DialoGPT-medium",
            inputs: message,
          }),
        }
      );

      const data = await response.json();

      if (data.generated_text) {
        return data.generated_text;
      } else if (
        Array.isArray(data) &&
        data.length > 0 &&
        data[0].generated_text
      ) {
        return data[0].generated_text;
      } else {
        return "Sorry, I didn’t get that.";
      }
    } catch (error) {
      console.error("Hugging Face error:", error);
      return "Oops! AI is currently unavailable.";
    }
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h2>Chat with us</h2>
            <button onClick={toggleChat}>×</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.sender}`}>
                {message.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <form className="chatbot-input" onSubmit={handleSendMessage}>
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Ask a question..."
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      <button className="chatbot-icon" onClick={toggleChat}>
        <img src={RobotIcon} alt="Chat" />
      </button>
    </div>
  );
};

export default ChatBot;
