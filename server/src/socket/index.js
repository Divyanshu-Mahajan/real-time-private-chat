const joinHandler = require("./handler/joinHandler");
const privateChatHandler = require("./handler/privateChatHandler");

module.exports = (io) => {
    io.on("connection", (socket) => {
        console.log("Socket connection successful", socket.id);
        joinHandler(io, socket);
        privateChatHandler(io, socket);
    });
};
