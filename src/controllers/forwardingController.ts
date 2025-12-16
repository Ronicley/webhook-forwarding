import { Request, Response } from 'express';
import ForwardingService from '../services/forwardingService';

class ForwardingController {
  private forwardingService: ForwardingService;

  constructor(forwardingService: ForwardingService) {
    this.forwardingService = forwardingService;
  }

  // Lista webhooks ativos
  async listActiveWebhooks(_req: Request, res: Response): Promise<void> {
    try {
      const webhooks = await this.forwardingService.getActiveWebhooks();
      res.json({ success: true, data: webhooks, count: webhooks.length });
    } catch (error) {
      console.error('Error listing active webhooks:', error);
      res.status(500).json({ error: (error as Error).message });
    }
  }
}

export default ForwardingController;
