import React, { useState, useRef, useEffect } from "react";
import "../../cssFiles/WillChat.css";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:8000";

function WillChat() {
  const [note, setNote] = useState("");
  const [messages, setMessages] = useState([]);
  const dummy = useRef();  
  
  useEffect(() => {
      dummy.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, [messages]);

    const submit_function = async () => {
  if (note.trim() === "") return;

  const newMessages = [...messages, { role: "user", content: note }];
  setMessages(newMessages);
  setNote("");

  try {
    const res = await fetch(`${API_BASE_URL}/will/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: newMessages,
      }),
    });

    if (!res.ok) throw new Error("Failed to fetch");

    const data = await res.json();
    const aiReply = data.response[data.response.length - 1];

    setMessages((prev) => [...prev, { role: "assistant", content: aiReply.content }]);
  } catch (err) {
    console.error("Error:", err);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "Error getting response." },
    ]);
  }
};

  


  return (
    <div className="parent">
      <div ref={dummy} className="dummy" />
      <div className="chat-area">
        {messages.length === 0 ? (
          <p className="chat-text">Talk to William!</p>
        ) : (
            [...messages].reverse().map((msg, index) => (
              <div key={index} className={`textbox ${msg.role === "assistant" ? "bot" : "user"}`}>
                {msg.content}
              </div>
            ))
        )}
        
      </div>

      <div className="input-div">
        <input
          className="chat-input"
          type="text"
          placeholder="Type your message.."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              submit_function();
            }
          }}
        />
        <button type="button" onClick={submit_function} className="chat-button" aria-label="Send message">
          ↑
        </button>
      </div>
    </div>
  );
}

export default WillChat;
