import express, { Router } from 'express';
import WebhookController from '../controllers/webhookController';
/**
 * @swagger
 * /webhooks:
 *   post:
 *     summary: Create a new webhook
 *     tags: [Webhooks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/WebhookInput'
 *     responses:
 *       201:
 *         description: Webhook created successfully
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 *   get:
 *     summary: Get all webhooks
 *     tags: [Webhooks]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *     responses:
 *       200:
 *         description: List of webhooks
 *       500:
 *         description: Server error
 * 
 * /webhooks/{id}:
 *   get:
 *     summary: Get webhook by ID
 *     tags: [Webhooks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Webhook details
 *       404:
 *         description: Webhook not found
 *   put:
 *     summary: Update webhook (full update)
 *     tags: [Webhooks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/WebhookInput'
 *     responses:
 *       200:
 *         description: Webhook updated
 *       404:
 *         description: Webhook not found
 *   patch:
 *     summary: Update webhook (partial update)
 *     tags: [Webhooks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/WebhookInput'
 *     responses:
 *       200:
 *         description: Webhook updated
 *       404:
 *         description: Webhook not found
 *   delete:
 *     summary: Delete webhook
 *     tags: [Webhooks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Webhook deleted
 */

function createWebhookRoutes(webhookController: WebhookController): Router {
  const router = express.Router();

  // Create webhook
  router.post('/', (req, res) => webhookController.create(req, res));
  
  // Get all webhooks
  router.get('/', (req, res) => webhookController.getAll(req, res));
  
  // Get webhook by ID
  router.get('/:id', (req, res) => webhookController.getById(req, res));
  
  // Update webhook
  router.put('/:id', (req, res) => webhookController.update(req, res));
  router.patch('/:id', (req, res) => webhookController.update(req, res));
  
  // Delete webhook
  router.delete('/:id', (req, res) => webhookController.delete(req, res));

  return router;
}

export default createWebhookRoutes;
