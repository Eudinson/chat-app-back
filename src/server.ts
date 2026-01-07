import app from './app.js';
import http from 'http';
import { Server } from 'socket.io';
import registerSockets from './sockets/socket.registry.js';

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        credentials: true
    }
});

// REGISTER SOCKET HANDLERS 
registerSockets(io);

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});