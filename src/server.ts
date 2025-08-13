import dotenv from 'dotenv';
dotenv.config();

import http from 'http';
import app from './app';
import { initWebSocket } from './config/websocket';
import { connectRabbitMQ } from './config/rabbitmq';
import { startConsumer } from './modules/notification/notification.consumer';

const PORT = process.env.PORT || 8080;

async function main() {
  const server = http.createServer(app);

  const io = initWebSocket(server);

  await connectRabbitMQ();

  startConsumer(io);

  server.listen(PORT, () => {
    console.log(`🚀 Server rodando na porta ${PORT}`);
  });
}

main().catch((err) => {
  console.error('Erro no servidor:', err);
  process.exit(1);
});
