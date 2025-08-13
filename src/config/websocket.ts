import { Server as HttpServer } from 'http';
import { Server as IOServer } from 'socket.io';

let io: IOServer;

export function initWebSocket(server: HttpServer): IOServer {
  io = new IOServer(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log('Cliente conectado via WebSocket', socket.id);

    socket.on('disconnect', () => {
      console.log('Cliente desconectado', socket.id);
    });
  });

  return io;
}

export function getIO(): IOServer {
  if (!io) throw new Error('Socket.io não inicializado');
  return io;
}
