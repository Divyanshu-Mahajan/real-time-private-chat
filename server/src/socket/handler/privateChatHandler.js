const { getUser } = require("../../store/userStore");

const privateChatHandler = (io, socket) => {
    socket.on("private_message", ({ to, message }) => {

        const sender = getUser(socket.id);
        const messageData = {
            from: socket.id,
            name: sender.name,
            to,
            message,
            timestamp: new Date()
        };

        // send to receiver
        socket.to(to).emit("receive_private_message", messageData);

        // optionally send to sender 
        socket.emit("receive_private_message", messageData);
    });
};

module.exports = privateChatHandler;
