const { addUser, getAllUsers, removeUser } = require("../../store/userStore");


const joinHandler = (io, socket) => {
    socket.on("join", (data) => {
        //Update the store
        addUser(socket.id, data.name);
        console.log(data.name);
        const users = getAllUsers();

        //Emit event "user_list" to all the socket
        io.emit("user_list", users);

    });

    socket.on("get_users", () => {

        const users = getAllUsers();

        socket.emit("user_list", users);

    });
    socket.on("disconnect", () => {
        console.log(socket.id);

        //remove user from store
        removeUser(socket.id);

        const users = getAllUsers();

        //Emit event "user_list" to all the socket
        io.emit("user_list", users);
    });
};

module.exports = joinHandler;