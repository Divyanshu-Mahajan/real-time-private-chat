import React from 'react'
import { useState } from 'react'
import socket from '../socket/socket';
import { useNavigate } from "react-router-dom";

const JoinHandler = () => {
    const [name, setName] = useState("");
    const navigate = useNavigate();

    const joinSubmitHandler = (event) => {
        event.preventDefault();

        if (!name.trim()) return;

        socket.emit("join", { name });

        navigate("/chat");
    };

    return (
        <form onSubmit={joinSubmitHandler}>
            <input
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <button type="submit">Join</button>
        </form>
    );
};

export default JoinHandler;
