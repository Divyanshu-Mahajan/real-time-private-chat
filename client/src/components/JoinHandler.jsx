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
        <div className="join-page">
            <div className="join-card">
                <p className="join-card__eyebrow">Real-time chat</p>
                <h1 className="join-card__title">Step into the conversation</h1>
                <p className="join-card__copy">
                    Pick a display name and join a fast, clean messaging workspace.
                </p>
                <form className="join-card__form" onSubmit={joinSubmitHandler}>
                    <input
                        className="join-card__input"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <button className="join-card__button" type="submit">Join chat</button>
                </form>
            </div>
        </div>
    );
};

export default JoinHandler;
