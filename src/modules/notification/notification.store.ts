import { NotificationStatus } from './notification.types';

const statusMap = new Map<string, NotificationStatus>();

export function setStatus(mensagemId: string, status: NotificationStatus) {
  statusMap.set(mensagemId, status);
}

export function getStatus(mensagemId: string): NotificationStatus | undefined {
  return statusMap.get(mensagemId);
}
