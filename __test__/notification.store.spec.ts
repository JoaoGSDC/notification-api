import { setStatus, getStatus } from '../src/modules/notification/notification.store';

describe('notification.store', () => {
  beforeEach(() => {
    (global as any).statusMap = new Map();
  });

  it('setStatus e getStatus devem funcionar corretamente', () => {
    setStatus('1', 'AGUARDANDO_PROCESSAMENTO');
    expect(getStatus('1')).toBe('AGUARDANDO_PROCESSAMENTO');

    setStatus('1', 'PROCESSADO_SUCESSO');
    expect(getStatus('1')).toBe('PROCESSADO_SUCESSO');

    expect(getStatus('inexistente')).toBeUndefined();
  });
});
