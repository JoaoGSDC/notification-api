import { Request, Response, NextFunction } from 'express';

export function errorHandler(err: any, _: Request, res: Response, __: NextFunction) {
  console.error('Erro inesperado:', err);
  res.status(500).json({ error: 'Erro interno do servidor' });
}
