import { startConsumer } from '../src/modules/notification/notification.consumer';
import * as rabbitmq from '../src/config/rabbitmq';
import * as service from '../src/modules/notification/notification.service';

describe('notification.consumer', () => {
  let consumeCallback: (msg: any) => void;
  const mockChannel = {
    assertQueue: jest.fn(),
    consume: jest.fn((_, cb) => {
      consumeCallback = cb;
    }),
    sendToQueue: jest.fn(),
    ack: jest.fn(),
  };

  const mockIO = {
    emit: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(rabbitmq, 'getChannel').mockReturnValue(mockChannel as any);
    jest.spyOn(service, 'updateStatus');
  });

  it('deve iniciar consumidor e processar mensagem', async () => {
    await startConsumer(mockIO as any);

    expect(mockChannel.assertQueue).toHaveBeenCalledWith('fila.notificacao.entrada.seunome', { durable: false });
    expect(mockChannel.assertQueue).toHaveBeenCalledWith('fila.notificacao.status.seunome', { durable: false });
    expect(mockChannel.consume).toHaveBeenCalledWith('fila.notificacao.entrada.seunome', expect.any(Function));

    const fakeMsg = {
      content: Buffer.from(JSON.stringify({ mensagemId: '123', conteudoMensagem: 'Teste mensagem' })),
    };

    await consumeCallback(fakeMsg);

    expect(service.updateStatus).toHaveBeenCalledWith(
      '123',
      expect.stringMatching(/PROCESSADO_SUCESSO|FALHA_PROCESSAMENTO/)
    );

    expect(mockChannel.sendToQueue).toHaveBeenCalledWith('fila.notificacao.status.seunome', expect.any(Buffer));

    expect(mockIO.emit).toHaveBeenCalledWith('statusUpdate', {
      mensagemId: '123',
      status: expect.stringMatching(/PROCESSADO_SUCESSO|FALHA_PROCESSAMENTO/),
    });

    expect(mockChannel.ack).toHaveBeenCalledWith(fakeMsg);
  });
});
