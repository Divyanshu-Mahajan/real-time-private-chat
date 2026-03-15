const userMap = new Map();

const addUser = (socketId, name) => {
    const user = {
        id: socketId,
        name
    };

    userMap.set(id, user);
};

const removeUser = (socketId) => {
    userMap.delete(socketId);
};

const getAllUsers = () => {
    return Array.from(userMap);
};

const getUser = (socketId) => {
    return userMap.get(socketId);
};

module.exports = {
    addUser,
    removeUser,
    getUser,
    getAllUsers
};