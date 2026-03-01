// Create a JavaScript function called detectEmotion
// It takes a text string as input
// Check if text contains stressed words: stressed, worried, tension, panic, help, deadline, anxiety, overwhelmed
// Check if text contains confused words: confused, don't understand, what is, explain, how does, not sure, unclear
// If stressed words found return object { emotion: "Stressed", emoji: "😰", message: "Take a deep breath, you got this! 💪" }
// If confused words found return object { emotion: "Confused", emoji: "🤔", message: "Let me help clarify that for you!" }
// Otherwise return object { emotion: "Neutral", emoji: "😊", message: "Doing great! Ask me anything." }
// Export the function as named export

export function detectEmotion(text) {
    const stressedWords = ["stressed", "worried", "tension", "panic", "help", "deadline", "anxiety", "overwhelmed"];
    const confusedWords = ["confused", "don't understand", "what is", "explain", "how does", "not sure", "unclear"];

    if (stressedWords.some(word => text.includes(word))) {
        return { emotion: "Stressed", emoji: "😰", message: "Take a deep breath, you got this! 💪" };
    }

    if (confusedWords.some(word => text.includes(word))) {
        return { emotion: "Confused", emoji: "🤔", message: "Let me help clarify that for you!" };
    }

    return { emotion: "Neutral", emoji: "😊", message: "Doing great! Ask me anything." };
}