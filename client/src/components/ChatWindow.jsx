import React from 'react'
import { useOutletContext, useParams } from 'react-router-dom';
import MessageInput from './MessageInput';
import socket from '../socket/socket';

const ChatWindow = () => {
    const { userId } = useParams();
    const { messages } = useOutletContext();
    const conversationMessages = messages[userId] || [];

    const sendMessage = (message) => {
        if (!userId) return;

        const messageData = {
            to: userId,
            message
        };

        socket.emit("private_message", messageData);
    };
    return (
        <div>
            <div>
                {
                    conversationMessages.map((msg, index) => (
                        <div key={index}>
                            <strong>{msg.from === socket.id ? "You" : msg.name}:</strong>
                            {msg.message}
                        </div>
                    ))
                }
            </div>
            <MessageInput onSendMessage={sendMessage} />
        </div>
    );
};

export default ChatWindow;
