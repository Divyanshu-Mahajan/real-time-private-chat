import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import socket from '../socket/socket';
import UserList from './UserList';
import { Outlet } from 'react-router-dom';

const ChatLayout = () => {
    const [userList, setUserList] = useState([]);
    const [messages, setMessages] = useState({});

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
        <div>
            <UserList users={userList}/>
            <main>
                <Outlet context={{ messages }} />
            </main>
        </div>
    )
}

export default ChatLayout;
