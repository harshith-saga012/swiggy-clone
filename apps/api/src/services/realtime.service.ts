import type { Server as SocketServer } from 'socket.io';
import type { RealtimePayload } from '../data/store.js';

let socketServer: SocketServer | undefined;

export function setSocketServer(server: SocketServer) {
  socketServer = server;
}

export function emitRealtimeEvent(payload: RealtimePayload) {
  socketServer?.emit(payload.channel, payload.data);
}
