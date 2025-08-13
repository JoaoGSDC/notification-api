import amqplib from 'amqplib';

let channel: amqplib.Channel | null = null;

export async function connectRabbitMQ(): Promise<amqplib.Channel> {
  const RABBITMQ_URL = process.env.RABBITMQ_URL;

  if (!RABBITMQ_URL) {
    throw new Error('RABBITMQ_URL environment variable is not set');
  }

  try {
    const conn = await amqplib.connect(RABBITMQ_URL);
    channel = await conn.createChannel();
    return channel;
  } catch (error) {
    throw new Error(`Failed to connect to RabbitMQ: ${(error as Error).message}`);
  }
}

export function getChannel(): amqplib.Channel {
  if (!channel) throw new Error('RabbitMQ channel not initialized');
  return channel;
}
