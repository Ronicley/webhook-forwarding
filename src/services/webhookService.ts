import * as admin from 'firebase-admin';

export interface WebhookData {
  url: string;
  name?: string;
  description?: string;
  active?: boolean;
  method?: string;
}

export interface Webhook extends WebhookData {
  id?: string;
  createdAt?: admin.firestore.Timestamp;
  updatedAt?: admin.firestore.Timestamp;
}

class WebhookService {
  private db: admin.firestore.Firestore;
  private collection: string;

  constructor(db: admin.firestore.Firestore) {
    this.db = db;
    this.collection = 'webhooks';
  }

  async create(data: WebhookData): Promise<Webhook> {
    try {
      // Validate required fields
      if (!data.url) {
        throw new Error('URL is required');
      }

      const webhookData: Omit<Webhook, 'id'> = {
        url: data.url,
        name: data.name || '',
        description: data.description || '',
        active: data.active !== undefined ? data.active : true,
        method: data.method || 'POST',
        createdAt: admin.firestore.FieldValue.serverTimestamp() as admin.firestore.Timestamp,
        updatedAt: admin.firestore.FieldValue.serverTimestamp() as admin.firestore.Timestamp,
      };

      const docRef = await this.db.collection(this.collection).add(webhookData);
      return { id: docRef.id, ...webhookData };
    } catch (error) {
      throw new Error(`Error creating webhook: ${(error as Error).message}`);
    }
  }

  async getAll(limit: number = 50): Promise<Webhook[]> {
    try {
      const snapshot = await this.db
        .collection(this.collection)
        .orderBy('createdAt', 'desc')
        .limit(limit)
        .get();
      
      const webhooks: Webhook[] = [];
      snapshot.forEach(doc => {
        webhooks.push({ id: doc.id, ...doc.data() } as Webhook);
      });
      
      return webhooks;
    } catch (error) {
      throw new Error(`Error fetching webhooks: ${(error as Error).message}`);
    }
  }

  async update(id: string, data: Partial<WebhookData>): Promise<Webhook> {
    try {
      const docRef = this.db.collection(this.collection).doc(id);
      const doc = await docRef.get();

      if (!doc.exists) {
        throw new Error('Webhook not found');
      }

      const updateData: any = {
        ...(data.url && { url: data.url }),
        ...(data.name !== undefined && { name: data.name }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.active !== undefined && { active: data.active }),
        ...(data.method && { method: data.method }),
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      };

      await docRef.update(updateData);
      const updated = await docRef.get();
      return { id: updated.id, ...updated.data() } as Webhook;
    } catch (error) {
      throw new Error(`Error updating webhook: ${(error as Error).message}`);
    }
  }

  async getById(id: string): Promise<Webhook | null> {
    try {
      const doc = await this.db.collection(this.collection).doc(id).get();
      if (!doc.exists) {
        return null;
      }
      return { id: doc.id, ...doc.data() } as Webhook;
    } catch (error) {
      throw new Error(`Error fetching webhook: ${(error as Error).message}`);
    }
  }

  async delete(id: string): Promise<{ success: boolean }> {
    try {
      await this.db.collection(this.collection).doc(id).delete();
      return { success: true };
    } catch (error) {
      throw new Error(`Error deleting webhook: ${(error as Error).message}`);
    }
  }
}

export default WebhookService;
