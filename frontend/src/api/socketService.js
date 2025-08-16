import { io } from "socket.io-client";
let socket;

export const connectToUpdates = (onUpdate) => {
  if (!socket) {
    socket = io(import.meta.env.VITE_API_URL); // from .env
  }
  socket.on("painting_update", onUpdate);
  return socket;
};
