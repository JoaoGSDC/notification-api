const statusMap = new Map<string, string>();

export function setStatus(id: string, status: string): void {
  statusMap.set(id, status);
}

export function getStatus(id: string): string | null {
  return statusMap.get(id) ?? null;
}

export { statusMap };
