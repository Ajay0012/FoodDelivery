import { Server as SocketIOServer } from "socket.io";

let io: SocketIOServer | null = null;

export function setIo(instance: SocketIOServer): void {
  io = instance;
}

export function getIo(): SocketIOServer {
  if (!io) {
    throw new Error("Socket.io instance not initialized");
  }
  return io;
}

export function emitOrderUpdate(orderId: string, payload: unknown): void {
  if (!io) {
    return;
  }
  io.to(`order-${orderId}`).emit("order_updated", payload);
}



