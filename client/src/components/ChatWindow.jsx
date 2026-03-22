import React from 'react'
import { useOutletContext, useParams } from 'react-router-dom';
import MessageInput from './MessageInput';
import socket from '../socket/socket';

const ChatWindow = () => {
    const { userId } = useParams();
    const { messages, userList } = useOutletContext();
    const conversationMessages = messages[userId] || [];
    const activeUser = userList.find((user) => user.id === userId);

    const sendMessage = (message) => {
        if (!userId) return;

        const messageData = {
            to: userId,
            message
        };

        socket.emit("private_message", messageData);
    };
    return (
        <section className="chat-window">
            <header className="chat-window__header">
                <div className="chat-window__identity">
                    <span className="chat-window__avatar">
                        {activeUser?.name?.slice(0, 1).toUpperCase() || "?"}
                    </span>
                    <div>
                        <h2 className="chat-window__name">{activeUser?.name || "Conversation"}</h2>
                        <p className="chat-window__status">Online now</p>
                    </div>
                </div>
            </header>

            <div className="chat-window__messages">
                {conversationMessages.length === 0 ? (
                    <div className="chat-window__empty">
                        <p className="chat-window__empty-title">No messages yet</p>
                        <p className="chat-window__empty-copy">
                            Send a message to start this conversation.
                        </p>
                    </div>
                ) : (
                    conversationMessages.map((msg, index) => (
                        <div
                            className={`chat-bubble${msg.from === socket.id ? " is-own" : ""}`}
                            key={index}
                        >
                            <p className="chat-bubble__author">
                                {msg.from === socket.id ? "You" : msg.name}
                            </p>
                            <p className="chat-bubble__text">{msg.message}</p>
                            <span className="chat-bubble__time">
                                {msg.timestamp
                                    ? new Date(msg.timestamp).toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit"
                                    })
                                    : ""}
                            </span>
                        </div>
                    ))
                )}
            </div>

            <MessageInput onSendMessage={sendMessage} />
        </section>
    );
};

export default ChatWindow;
