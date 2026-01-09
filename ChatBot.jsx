import { useState } from "react";
import "./App.css";   // 👈 External CSS import

function ChatBot() {
  const [chatList, setChatList] = useState([]);
  const [userInput, setUserInput] = useState("");

  const sendMessage = async () => {
    if (!userInput.trim()) return;

    setChatList([...chatList, { from: "user", text: userInput }]);

    const response = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userInput }),
    });

    const data = await response.json();

    setChatList((prev) => [...prev, { from: "bot", text: data.reply }]);
    setUserInput("");
  };

  return (
    <div className="chat-container">
      <h2 className="chat-title">Chatbot</h2>

      <div className="chat-box">
        {chatList.map((msg, i) => (
          <div
            key={i}
            className={`message ${msg.from === "user" ? "user" : "bot"}`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <input
        className="chat-input"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder="Type your message..."
      />

      <button className="send-btn" onClick={sendMessage}>
        Send
      </button>
    </div>
  );
}

export default ChatBot;
