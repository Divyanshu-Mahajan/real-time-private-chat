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
        <form className="message-composer" onSubmit={handleSubmit}>
            <input
                className="message-composer__input"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a message"
            />

            <button className="message-composer__button" type="submit">Send</button>
        </form>
    )
}

export default MessageInput;
