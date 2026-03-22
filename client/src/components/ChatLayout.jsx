import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import socket from '../socket/socket';
import UserList from './UserList';
import { Outlet, useOutlet } from 'react-router-dom';

const ChatLayout = () => {
    const [userList, setUserList] = useState([]);
    const [messages, setMessages] = useState({});
    const outlet = useOutlet();

    //Get the all user list
    useEffect(() => {
        const handleUserList = (users) => {
            const filtered = users.filter((user) => user.id !== socket.id);
            setUserList(filtered);
        };

        const handleReceiveMessage = (messageData) => {
            const conversationId =
                messageData.from === socket.id ? messageData.to : messageData.from;

            setMessages((prev) => ({
                ...prev,
                [conversationId]: [...(prev[conversationId] || []), messageData]
            }));
        };

        socket.on("user_list", handleUserList);
        socket.on("receive_private_message", handleReceiveMessage);

        socket.emit("get_users");
        return () => {
            socket.off("user_list", handleUserList);
            socket.off("receive_private_message", handleReceiveMessage);
        };
    }, []);

    return (
        <div className="chat-app-shell">
            <UserList users={userList}/>
            <main className="chat-content">
                {outlet ? (
                    <Outlet context={{ messages, userList }} />
                ) : (
                    <section className="chat-empty-state">
                        <p className="chat-empty-state__eyebrow">Your inbox is live</p>
                        <h2 className="chat-empty-state__title">Choose a conversation to start messaging</h2>
                        <p className="chat-empty-state__copy">
                            Select someone from the sidebar and your messages will appear here instantly.
                        </p>
                    </section>
                )}
            </main>
        </div>
    )
}

export default ChatLayout;
