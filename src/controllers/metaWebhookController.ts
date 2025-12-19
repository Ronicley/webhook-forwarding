import { Request, Response } from 'express';
import ForwardingService from '../services/forwardingService';

class MetaWebhookController {
  private forwardingService?: ForwardingService;

  constructor(forwardingService?: ForwardingService) {
    this.forwardingService = forwardingService;
  }

  // Recebimento de mensagens (POST) - Meta envia mensagens aqui
  async receive(req: Request, res: Response): Promise<void> {
    try {
      const body = req.body;

      // Gateway-only: não persistimos nem tratamos o conteúdo,
      // apenas repassamos o payload para as aplicações inscritas.
      if (this.forwardingService) {
        const skipPattern = process.env.FORWARDING_SKIP_PATTERN || 'dev.cubiq.com.br/messages';
        await this.forwardingService.forwardToWebhooks(body, skipPattern);
      }

      // Sempre retorna 200 OK para Meta confirmar recebimento
      res.status(200).json({ success: true, message: 'EVENT_RECEIVED' });
    } catch (error) {
      console.error('Error processing webhook:', error);
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async verifyWhatsAppWebHook(req: Request, res: Response) {
    const token = req.query['hub.verify_token'];

    if (token === process.env.WA_HUB_VERIFY_TOKEN) {
      return res.status(200).send(req.query['hub.challenge']);
    }

    return res.status(403).send('Error, wrong token');
  }
}

export default MetaWebhookController;
