// Create a React component called EmotionBadge
// Accept props: emotion (string), emoji (string), message (string)
// Display a small card with the emoji and emotion text and message below
// If emotion is "Stressed" use red background
// If emotion is "Confused" use yellow background
// If emotion is "Neutral" use green background
// Rounded card style with padding
// Export as default component
import React from 'react';

const EmotionBadge = ({ emotion, emoji, message }) => {
    let backgroundColor;               

    switch (emotion) {
        case "Stressed":
            backgroundColor = "#ff6b6b"; // Red background
            break;
        case "Confused":
            backgroundColor = "#ffd93d"; // Yellow background
            break;
        case "Neutral":
            backgroundColor = "#4cd964"; // Green background
            break;
        default:
            backgroundColor = "#ffffff"; // Default white background
    }

    return (
        <div style={{
            backgroundColor: backgroundColor,
            padding: "10px",
            borderRadius: "8px",
            margin: "5px",
            textAlign: "center",
            width: "150px"
        }}>
            <div style={{ fontSize: "24px" }}>{emoji}</div>
            <div style={{ fontWeight: "bold", fontSize: "14px" }}>{emotion}</div>
            <div style={{ fontSize: "12px" }}>{message}</div>
        </div>
    );
};

export default EmotionBadge;