import React, { useState } from 'react';
import EmotionBadge from './EmotionBadge';

const SubChat = ({ mainContext, emotion }) => {
    const [messages, setMessages] = useState([
        { type: "ai", text: "👋 Ask me doubts about the main topic!" }
    ]);
    const [input, setInput] = useState("");

    const handleAsk = async () => {
        if (input.trim() === "") return;
        const userMessage = { type: "user", text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput("");
        try {
            const response = await fetch("http://localhost:5000/ask", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question: input, context: mainContext })
            });
            const data = await response.json();
            setMessages(prev => [...prev, { type: "ai", text: data.answer }]);
        } catch (error) {
            setMessages(prev => [...prev, { type: "ai", text: "Error! Try again." }]);
        }
    };

    return (
        <div style={{ width: "300px", backgroundColor: "#1a1a2e", height: "100vh", display: "flex", flexDirection: "column", padding: "15px" }}>
            <div style={{ color: "#4f46e5", fontSize: "16px", fontWeight: "bold", marginBottom: "5px" }}>
                💬 Follow-up Chat
            </div>
            <div style={{ color: "#888", fontSize: "11px", marginBottom: "10px" }}>
                Context: {mainContext ? mainContext.substring(0, 50) + "..." : "No topic yet"}
            </div>
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "10px" }}>
                {messages.map((msg, index) => (
                    <div key={index} style={{ display: "flex", justifyContent: msg.type === "user" ? "flex-end" : "flex-start" }}>
                        <div style={{
                            backgroundColor: msg.type === "user" ? "#4f46e5" : "#0f0f1a",
                            color: "white",
                            padding: "8px 12px",
                            borderRadius: msg.type === "user" ? "15px 15px 0px 15px" : "15px 15px 15px 0px",
                            maxWidth: "85%",
                            fontSize: "12px"
                        }}>
                            {msg.text}
                        </div>
                    </div>
                ))}
            </div>
            <div style={{ display: "flex", gap: "5px", marginBottom: "15px" }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleAsk()}
                    placeholder="Ask a follow-up..."
                    style={{ flex: 1, padding: "8px 12px", borderRadius: "20px", border: "1px solid #4f46e5", backgroundColor: "#0f0f1a", color: "white", fontSize: "12px", outline: "none" }}
                />
                <button onClick={handleAsk}
                    style={{ backgroundColor: "#4f46e5", color: "white", border: "none", padding: "8px 12px", borderRadius: "20px", cursor: "pointer", fontSize: "12px" }}>
                    Ask
                </button>
            </div>
            <div>
                <div style={{ color: "#4f46e5", fontSize: "14px", fontWeight: "bold", marginBottom: "10px" }}>
                    🧠 Emotion Status
                </div>
                <EmotionBadge
                    emotion={emotion ? emotion.emotion : "Neutral"}
                    emoji={emotion ? emotion.emoji : "😊"}
                    message={emotion ? emotion.message : "Doing great!"}
                />
            </div>
        </div>
    );
};

export default SubChat;