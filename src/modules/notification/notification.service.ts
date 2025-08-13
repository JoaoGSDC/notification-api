import { getChannel } from '../../config/rabbitmq';
import { NotificationMessage, NotificationStatus } from './notification.types';
import { setStatus } from './notification.store';

const QUEUE_IN = 'fila.notificacao.entrada.seunome';
const QUEUE_STATUS = 'fila.notificacao.status.seunome';

export async function publishNotification(msg: NotificationMessage) {
  const channel = getChannel();
  await channel.assertQueue(QUEUE_IN, { durable: false });

  const payload = JSON.stringify(msg);
  channel.sendToQueue(QUEUE_IN, Buffer.from(payload));

  setStatus(msg.mensagemId, 'AGUARDANDO_PROCESSAMENTO');
}

export function updateStatus(mensagemId: string, status: NotificationStatus) {
  setStatus(mensagemId, status);
}
