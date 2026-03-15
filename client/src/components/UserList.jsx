import React from 'react'
import { Link } from 'react-router-dom'

const UserList = ({ users }) => {
    return (
        <aside>
            {
                users.length === 0 ? (
                    <p>No user found</p>
                ) : (
                    <ul>
                        {users.map(user => (
                            <Link key={user.id} to={`/chat/${user.id}`}>
                                {user.name}
                            </Link>
                        ))}
                    </ul>
                )
            }
        </aside>
    )
}

export default UserList
