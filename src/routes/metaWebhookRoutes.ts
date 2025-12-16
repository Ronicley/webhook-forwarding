import express, { Router } from 'express';
import MetaWebhookController from '../controllers/metaWebhookController';
/**
 * @swagger
 * /meta/webhook:
 *   post:
 *     summary: Receive webhooks from Meta
 *     tags: [Meta Webhook]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Message received
 * 
 */

function createMetaWebhookRoutes(metaWebhookController: MetaWebhookController): Router {
  const router = express.Router();
  
  // POST - Receber mensagens do webhook da Meta
  router.post('/', (req, res) => metaWebhookController.receive(req, res));

  return router;
}

export default createMetaWebhookRoutes;
