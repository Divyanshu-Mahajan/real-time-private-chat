import React from 'react'
import { useState } from 'react'

const MessageInput = ({ onSendMessage }) => {
    const [message, setMessage] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!message.trim()) return;
        onSendMessage(message);
        setMessage("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type message"
            />

            <button type="submit">Send</button>
        </form>
    )
}

export default MessageInput;
