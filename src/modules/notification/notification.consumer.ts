import { Server as IOServer } from 'socket.io';
import { getChannel } from '../../config/rabbitmq';
import { NotificationMessage, NotificationStatus } from './notification.types';
import { updateStatus } from './notification.service';

const QUEUE_IN = 'fila.notificacao.entrada.seunome';
const QUEUE_STATUS = 'fila.notificacao.status.seunome';

export async function startConsumer(io: IOServer) {
  const channel = getChannel();

  await channel.assertQueue(QUEUE_IN, { durable: false });
  await channel.assertQueue(QUEUE_STATUS, { durable: false });

  channel.consume(QUEUE_IN, async (msg) => {
    if (!msg) return;

    const content = msg.content.toString();
    const notification: NotificationMessage = JSON.parse(content);

    await new Promise((r) => setTimeout(r, 1000 + Math.random() * 1000));

    const isFail = Math.random() <= 0.2;
    const status: NotificationStatus = isFail ? 'FALHA_PROCESSAMENTO' : 'PROCESSADO_SUCESSO';

    updateStatus(notification.mensagemId, status);

    const statusPayload = JSON.stringify({
      mensagemId: notification.mensagemId,
      status,
    });

    channel.sendToQueue(QUEUE_STATUS, Buffer.from(statusPayload));

    io.emit('statusUpdate', {
      mensagemId: notification.mensagemId,
      status,
    });

    channel.ack(msg);
  });

  console.log('Consumidor de notificações iniciado');
}
