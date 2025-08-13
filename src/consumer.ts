import { Server } from 'socket.io';
import { getChannel } from './config/rabbitmq';
import { setStatus } from './store/status.store';

export async function startConsumer(io: Server, queueName: string): Promise<void> {
  const channel = getChannel();
  await channel.assertQueue(queueName, { durable: false });

  channel.consume(queueName, async (msg: any) => {
    if (!msg) return;

    const { mensagemId, conteudoMensagem } = JSON.parse(msg.content.toString());
    console.log(`📥 Recebido: ${mensagemId} - ${conteudoMensagem}`);

    await new Promise((res) => setTimeout(res, 1000 + Math.random() * 1000));

    const success = Math.random() > 0.2;
    const status = success ? 'PROCESSADO_SUCESSO' : 'FALHA_PROCESSAMENTO';

    setStatus(mensagemId, status);

    io.emit('statusUpdate', { mensagemId, status });

    console.log(`📤 Status enviado: ${mensagemId} - ${status}`);
    channel.ack(msg);
  });
}
