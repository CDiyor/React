import { useState } from 'react';
import { Chatbot } from 'supersimpledev'
import LoadingImage from '../assets/loading-spinner.gif'
import './ChatInput.css'

export function ChatInput({ chatMessages, setChatMessages }) {
    const [inputText, setInputText] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    function saveInputText(event) {
        setInputText(event.target.value);
    }

    async function sendMessage() {
        const newChatMessages = [
            ...chatMessages,
            { message: inputText, sender: "user", id: crypto.randomUUID() },
        ];
        if (isLoading == false && inputText !== "") {
            setChatMessages(newChatMessages);
            setInputText("");
            setIsLoading(true);
            setChatMessages([
                ...newChatMessages,
                {
                    message: <img src={LoadingImage} className="loading" />,
                    sender: "robot",
                    id: crypto.randomUUID(),
                },
            ]);
            const response = await Chatbot.getResponseAsync(inputText);
            setChatMessages([
                ...newChatMessages,
                { message: response, sender: "robot", id: crypto.randomUUID() },
            ]);
            setIsLoading(false);
        }
    }

    return (
        <div className="chat-input-container">
            <input
                placeholder="send message to chatbot"
                size="30"
                onChange={saveInputText}
                value={inputText}
                onKeyDown={(event) => {
                    if (event.key === "Enter") {
                        sendMessage();
                    } else if (event.key === "Escape") {
                        setInputText("");
                    }
                }}
                className="chat-input"
            />
            <button onClick={sendMessage} className="send-button">
                Send
            </button>
        </div>
    );
}
