import { Router, Request, Response } from 'express';
import * as notificationService from '../modules/notification/notification.service';
import { NotificationMessage } from '../modules/notification/notification.types';
import { getStatus } from '../modules/notification/notification.store';

const router = Router();

router.post('/notificar', async (req: Request, res: Response) => {
  const { mensagemId, conteudoMensagem } = req.body as NotificationMessage;

  if (!mensagemId || !conteudoMensagem) {
    return res.status(400).json({ error: 'mensagemId e conteudoMensagem são obrigatórios' });
  }

  try {
    await notificationService.publishNotification({ mensagemId, conteudoMensagem });
    return res.status(202).json({ mensagemId });
  } catch (err) {
    console.error('Erro ao publicar notificação:', err);
    return res.status(500).json({ error: 'Erro interno' });
  }
});

router.get('/notificar/status/:mensagemId', (req, res) => {
  const mensagemId = req.params.mensagemId;
  const status = getStatus(mensagemId);

  if (!status) {
    return res.status(404).json({ error: 'Mensagem não encontrada' });
  }

  return res.json({ mensagemId, status });
});

export default router;
