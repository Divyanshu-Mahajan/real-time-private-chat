const dotenv = require("dotenv");
dotenv.config({
    path: ".env"
});
const http = require("http");
const app = require("./app");
const { Server } = require("socket.io");
const server = http.createServer(app);
const initSocket = require("./socket");

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        credentials: true
    }
});

initSocket(io);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});