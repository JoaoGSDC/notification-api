import { publishNotification, updateStatus } from '../src/modules/notification/notification.service';
import * as rabbitmq from '../src/config/rabbitmq';
import * as store from '../src/modules/notification/notification.store';

describe('notification.service', () => {
  const mockChannel = {
    assertQueue: jest.fn(),
    sendToQueue: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(rabbitmq, 'getChannel').mockReturnValue(mockChannel as any);
    jest.spyOn(store, 'setStatus').mockImplementation(() => {});
  });

  it('publishNotification deve enviar a mensagem e setar status', async () => {
    const msg = { mensagemId: '123', conteudoMensagem: 'Teste' };

    await publishNotification(msg);

    expect(mockChannel.assertQueue).toHaveBeenCalledWith('fila.notificacao.entrada.seunome', { durable: false });
    expect(mockChannel.sendToQueue).toHaveBeenCalledWith(
      'fila.notificacao.entrada.seunome',
      Buffer.from(JSON.stringify(msg))
    );
    expect(store.setStatus).toHaveBeenCalledWith('123', 'AGUARDANDO_PROCESSAMENTO');
  });

  it('updateStatus deve chamar setStatus com os parametros corretos', () => {
    updateStatus('123', 'PROCESSADO_SUCESSO');
    expect(store.setStatus).toHaveBeenCalledWith('123', 'PROCESSADO_SUCESSO');
  });
});
