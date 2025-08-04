import { Server } from "socket.io";

let io; // Declare io instance

export function getReceiverSocketId(userId) {
  return userSocketMap[userId];
}

// used to store online users
const userSocketMap = {}; // {userId: socketId}

export function initSocket(server, sessionMiddleware) {
  io = new Server(server, {
    cors: {
      origin: ["http://localhost:5173"],
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    console.log("A user connected", socket.id);

    const userId = socket.handshake.query.userId;
    if (userId) {
      userSocketMap[userId] = socket.id;
      console.log(`User ${userId} connected with socket ID ${socket.id}`);
    }

    // io.emit() is used to send events to all the connected clients
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    // Handle socket disconnection
    socket.on("disconnect", () => {
      console.log("A user disconnected", socket.id);
      // Find and remove the user from userSocketMap
      for (const [userId, socketId] of Object.entries(userSocketMap)) {
        if (socketId === socket.id) {
          delete userSocketMap[userId];
          console.log(`User ${userId} disconnected`);
          break;
        }
      }
      io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
  });

  return io;
}

// Export io instance (will be undefined until initSocket is called)
export { io };
