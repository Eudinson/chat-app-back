import { Server, Socket } from "socket.io"
import { chatSocket } from "./chat.socket.js";

type UsersType = {
    id: string;
    name: string;
}

type UsersListType = UsersType[];

let users: UsersListType = [];

const registerSockets = (io: Server) => {

    io.on('connection', (socket: Socket) => {

        console.log('Connected users:', socket.id);

        socket.on("new-user", (name: string) => {

            const user: UsersType = {
                id: socket.id,
                name: name
            }

            users.push(user);
            io.emit('all-users', users);
            console.log('New user connected:', users);
        });


        // Here you can register various event handlers for the socket
        chatSocket(socket, io);

        socket.on('disconnect', () => {
            
            console.log(`Client disconnected: ${socket.id}`);

            users = users.filter(user => user.id !== socket.id);
            io.emit('all-users', users);

        });
    });
}

export default registerSockets;