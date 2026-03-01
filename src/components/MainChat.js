import React, { useState } from 'react';

const MainChat = ({ messages, onAsk }) => {
    const [input, setInput] = useState("");

    const handleAsk = () => {
        if (input.trim() === "") return;
        onAsk(input);
        setInput("");
    };

    return (
        <div style={{ flex: 1, backgroundColor: "#0f0f1a", height: "100vh", display: "flex", flexDirection: "column", padding: "20px" }}>
            
            {/* Header */}
            <div style={{ color: "white", fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
                🎓 Campus Buddy
            </div>

            {/* Chat Messages */}
            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "15px", paddingBottom: "20px" }}>
                {messages.map((msg, index) => (
                    <div key={index}>
                        {/* User Message - Right Side */}
                        {msg.type === "user" && (
                            <div style={{ display: "flex", justifyContent: "flex-end" }}>
                                <div style={{ backgroundColor: "#4f46e5", color: "white", padding: "12px 16px", borderRadius: "18px 18px 0px 18px", maxWidth: "60%", fontSize: "14px" }}>
                                    {msg.text}
                                </div>
                            </div>
                        )}

                        {/* AI Message - Left Side */}
                        {msg.type === "ai" && (
                            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                                <div style={{ backgroundColor: "#1a1a2e", color: "white", padding: "12px 16px", borderRadius: "18px 18px 18px 0px", maxWidth: "60%", fontSize: "14px" }}>
                                    {msg.text}
                                </div>
                                {msg.source && (
                                    <div style={{ color: "#888", fontSize: "11px", marginTop: "5px", marginLeft: "5px" }}>
                                        📄 Source: {msg.source}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Input Box */}
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleAsk()}
                    placeholder="Ask anything about campus..."
                    style={{ flex: 1, padding: "12px 16px", borderRadius: "25px", border: "1px solid #4f46e5", backgroundColor: "#1a1a2e", color: "white", fontSize: "14px", outline: "none" }}
                />
                <button
                    onClick={handleAsk}
                    style={{ backgroundColor: "#4f46e5", color: "white", border: "none", padding: "12px 24px", borderRadius: "25px", cursor: "pointer", fontSize: "14px", fontWeight: "bold" }}>
                    Ask 🚀
                </button>
            </div>
        </div>
    );
};

export default MainChat;