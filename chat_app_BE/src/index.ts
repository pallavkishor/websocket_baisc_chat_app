import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface User {
  socket: WebSocket;
  room: string;
}
let allSockets: User[] = [];
wss.on("connection", function (socket) {
  socket.on("message", (msg) => {
    const parsedMsg = JSON.parse(msg as unknown as string);

    if (parsedMsg.type === "join") {
      allSockets.push({
        socket,
        room: parsedMsg.payload.roomId,
      });
    }
    if (parsedMsg.type === "chat") {
      let currentUserRoom = null;
      for (let i = 0; i < allSockets.length; i++) {
        if (allSockets[i]?.socket == socket) {
          currentUserRoom = allSockets[i]?.room;
          break;
        }
      }

      for (let i = 0; i < allSockets.length; i++) {
        if (allSockets[i]?.room == currentUserRoom) {
          allSockets[i]?.socket.send(parsedMsg.payload.message);
        }
      }
    }
  });
});
