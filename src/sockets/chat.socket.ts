import type { Server, Socket } from "socket.io";

type MessageType = {
  id: string;
  from: string
  messages: string;
}

export function chatSocket(socket: Socket, io: Server) {

  socket.on("send-message", (message: MessageType, room: string) => {

    if (!room) {
      io.emit("from-server", message);
      return;
    }

    io.to(room).emit("from-server", message);

    // emit back to the sender
    socket.emit("from-server", message);
  });
}
