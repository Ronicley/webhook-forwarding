import { Request, Response } from 'express';
import WebhookService from '../services/webhookService';

class WebhookController {
  private webhookService: WebhookService;

  constructor(webhookService: WebhookService) {
    this.webhookService = webhookService;
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const { url, name, description, active, method } = req.body;
      
      if (!url) {
        res.status(400).json({ error: 'URL is required' });
        return;
      }

      const data = { url, name, description, active, method };
      const result = await this.webhookService.create(data);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      console.error('Error in webhook creation:', error);
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const webhooks = await this.webhookService.getAll(limit);
      res.json({ success: true, data: webhooks, count: webhooks.length });
    } catch (error) {
      console.error('Error fetching webhooks:', error);
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async getById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const webhook = await this.webhookService.getById(id);
      
      if (!webhook) {
        res.status(404).json({ error: 'Webhook not found' });
        return;
      }
      
      res.json({ success: true, data: webhook });
    } catch (error) {
      console.error('Error fetching webhook:', error);
      res.status(500).json({ error: (error as Error).message });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { url, name, description, active, method } = req.body;
      
      const data = { url, name, description, active, method };
      const result = await this.webhookService.update(id, data);
      res.json({ success: true, data: result });
    } catch (error) {
      console.error('Error updating webhook:', error);
      const status = (error as Error).message.includes('not found') ? 404 : 500;
      res.status(status).json({ error: (error as Error).message });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await this.webhookService.delete(id);
      res.json({ success: true, message: 'Webhook deleted' });
    } catch (error) {
      console.error('Error deleting webhook:', error);
      res.status(500).json({ error: (error as Error).message });
    }
  }
}

export default WebhookController;
