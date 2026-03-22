import React from 'react'
import { NavLink } from 'react-router-dom'

const UserList = ({ users }) => {
    return (
        <aside className="chat-sidebar">
            <div className="chat-sidebar__header">
                <p className="chat-sidebar__eyebrow">Messages</p>
                <h1 className="chat-sidebar__title">Inbox</h1>
            </div>
            {
                users.length === 0 ? (
                    <p className="chat-sidebar__empty">No user found</p>
                ) : (
                    <ul className="chat-user-list">
                        {users.map(user => (
                            <li key={user.id}>
                                <NavLink
                                    to={`/chat/${user.id}`}
                                    className={({ isActive }) =>
                                        `chat-user-list__link${isActive ? " is-active" : ""}`
                                    }
                                >
                                    <span className="chat-user-list__avatar">
                                        {user.name.slice(0, 1).toUpperCase()}
                                    </span>
                                    <span className="chat-user-list__content">
                                        <span className="chat-user-list__name">{user.name}</span>
                                        <span className="chat-user-list__status">Available to chat</span>
                                    </span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                )
            }
        </aside>
    )
}

export default UserList
