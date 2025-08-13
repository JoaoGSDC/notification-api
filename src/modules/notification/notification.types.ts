export interface NotificationMessage {
  mensagemId: string;
  conteudoMensagem: string;
}

export type NotificationStatus = 'AGUARDANDO_PROCESSAMENTO' | 'PROCESSADO_SUCESSO' | 'FALHA_PROCESSAMENTO';
