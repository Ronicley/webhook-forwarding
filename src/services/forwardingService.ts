import * as admin from 'firebase-admin';
import axios, { AxiosRequestConfig } from 'axios';
import { Webhook } from './webhookService';

interface ForwardingResult {
  webhookId?: string;
  url: string;
  success: boolean;
  status?: number;
  error?: string;
}

interface ForwardingResponse {
  forwarded: number;
  results: ForwardingResult[];
}

class ForwardingService {
  private db: admin.firestore.Firestore;

  constructor(db: admin.firestore.Firestore) {
    this.db = db;
  }

  async getActiveWebhooks(): Promise<Webhook[]> {
    try {
      const snapshot = await this.db
        .collection('webhooks')
        .where('active', '==', true)
        .get();
      
      const webhooks: Webhook[] = [];
      snapshot.forEach(doc => {
        webhooks.push({ id: doc.id, ...doc.data() } as Webhook);
      });
      
      return webhooks;
    } catch (error) {
      throw new Error(`Error fetching active webhooks: ${(error as Error).message}`);
    }
  }

  async forwardToWebhooks(payload: any, sourceUrl: string | null = null): Promise<ForwardingResponse> {
    try {
      const webhooks = await this.getActiveWebhooks();
      
      if (webhooks.length === 0) {
        console.log('No active webhooks to forward to');
        return { forwarded: 0, results: [] };
      }

      const results: ForwardingResult[] = [];

      for (const webhook of webhooks) {
        // Skip if trying to forward to the source URL (avoid loops)
        if (sourceUrl && webhook.url.includes(sourceUrl)) {
          console.log(`Skipping ${webhook.url} to avoid loop`);
          continue;
        }

        console.log(`Forwarding to: ${webhook.url}`);

        // Forward assíncrono (não aguarda resposta)
        this.forwardRequest(webhook, payload)
          .then(response => {
            results.push({
              webhookId: webhook.id,
              url: webhook.url,
              success: true,
              status: response.status,
            });
          })
          .catch(error => {
            console.error(`Error forwarding to ${webhook.url}:`, error.message);
            results.push({
              webhookId: webhook.id,
              url: webhook.url,
              success: false,
              error: error.message,
            });
          });
      }

      return { forwarded: webhooks.length, results };
    } catch (error) {
      throw new Error(`Error in forwarding process: ${(error as Error).message}`);
    }
  }

  async forwardRequest(webhook: Webhook, payload: any): Promise<any> {
    const config: AxiosRequestConfig = {
      method: webhook.method as any || 'POST',
      url: webhook.url,
      data: payload,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000, // 30 segundos
    };

    return axios(config);
  }

  async logForwarding(webhookId: string, payload: any, result: any): Promise<void> {
    try {
      await this.db.collection('forwarding_logs').add({
        webhookId,
        payload,
        result,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error logging forwarding:', error);
    }
  }
}

export default ForwardingService;
