 import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import MainChat from '../components/MainChat';
import SubChat from '../components/SubChat';
import { detectEmotion } from '../components/emotionDetector';

const Home = () => {
    const [messages, setMessages] = useState([
        { type: "ai", text: "👋 Hi! I'm Campus Buddy! Ask me anything about your college!", source: null }
    ]);
    const [emotion, setEmotion] = useState({ emotion: "Neutral", emoji: "😊", message: "Doing great! Ask me anything." });
    const [lastAnswer, setLastAnswer] = useState("");

    const handleAsk = async (question) => {
        const detectedEmotion = detectEmotion(question);
        setEmotion(detectedEmotion);

        const userMessage = { type: "user", text: question };
        setMessages(prev => [...prev, userMessage]);

        try {
            const response = await fetch("http://localhost:5000/ask", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question })
            });
            const data = await response.json();
            const aiMessage = { type: "ai", text: data.answer, source: data.source };
            setMessages(prev => [...prev, aiMessage]);
            setLastAnswer(data.answer);

        } catch (error) {
            const errorMessage = { type: "ai", text: "Sorry! Backend is not connected!", source: null };
            setMessages(prev => [...prev, errorMessage]);
        }
    };

    const handleSelect = (item) => {
        handleAsk(item);
    };

    return (
        <div style={{ display: "flex", height: "100vh", backgroundColor: "#0f0f1a" }}>
            <Sidebar onSelect={handleSelect} />
            <MainChat messages={messages} onAsk={handleAsk} />
            <SubChat mainContext={lastAnswer} emotion={emotion} />
        </div>
    );
};

export default Home;