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
 *   get:
 *     summary: Verify WhatsApp webhook with Meta
 *     tags: [Meta Webhook]
 *     description: |
 *       Endpoint used by Meta to verify the webhook URL during initial setup.
 *       Meta sends a GET request with hub.verify_token and hub.challenge query parameters.
 *       If the verify token matches the WA_HUB_VERIFY_TOKEN environment variable,
 *       the challenge value is returned to confirm the webhook.
 *     parameters:
 *       - in: query
 *         name: hub.verify_token
 *         required: false
 *         schema:
 *           type: string
 *         description: Verification token from Meta
 *       - in: query
 *         name: hub.challenge
 *         required: false
 *         schema:
 *           type: string
 *         description: Challenge string from Meta
 *     responses:
 *       200:
 *         description: Webhook verification successful - returns the challenge value
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *       403:
 *         description: Webhook verification failed - invalid or missing verification token
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *               example: Error, wrong token
 * 
 */

function createMetaWebhookRoutes(metaWebhookController: MetaWebhookController): Router {
  const router = express.Router();
  
  // POST - Receber mensagens do webhook da Meta
  router.post('/', (req, res) => metaWebhookController.receive(req, res));
  router.get('/', (req, res) => metaWebhookController.verifyWhatsAppWebHook(req, res));

  return router;
}

export default createMetaWebhookRoutes;
